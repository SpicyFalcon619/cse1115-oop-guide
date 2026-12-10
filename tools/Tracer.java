/* Runs a compiled Java program under the Java Debug Interface and records, for every line that executes in the
   student's own classes: the line, the call stack with local variables, every reachable object, every static
   field, and the output printed so far. The result is printed as one JSON document.

   Usage: java Tracer <classes dir> <main class> <max steps>
   The classes dir must hold the compiled program plus Harness.class (written by tools/gen-traces.js), which
   captures System.out into the static String Harness.out and then calls Main.main. */
import com.sun.jdi.*;
import com.sun.jdi.connect.*;
import com.sun.jdi.event.*;
import com.sun.jdi.request.*;
import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Tracer {
    static VirtualMachine vm;
    static Set<String> user = new LinkedHashSet<>();
    static Map<String, ReferenceType> loaded = new LinkedHashMap<>();
    static ReferenceType harness;
    static Map<Long, Integer> ids = new HashMap<>();
    static Map<Integer, String> lastJson = new LinkedHashMap<>();
    static Set<Integer> everSeen = new LinkedHashSet<>();
    static final Set<String> BOX = new HashSet<>(Arrays.asList("java.lang.Integer", "java.lang.Long", "java.lang.Short", "java.lang.Byte", "java.lang.Double", "java.lang.Float", "java.lang.Boolean", "java.lang.Character"));
    static boolean harnessFinished = false;

    static String q(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            switch (c) {
                case '"': b.append("\\\""); break;
                case '\\': b.append("\\\\"); break;
                case '\n': b.append("\\n"); break;
                case '\r': b.append("\\r"); break;
                case '\t': b.append("\\t"); break;
                default: if (c < 32) b.append(String.format("\\u%04x", (int) c)); else b.append(c);
            }
        }
        return b.append('"').toString();
    }

    static boolean isUser(String cls) { return user.contains(cls); }

    static String prim(Value v) {
        if (v == null) return "null";
        if (v instanceof CharValue) return "'" + ((CharValue) v).value() + "'";
        if (v instanceof BooleanValue || v instanceof ByteValue || v instanceof ShortValue || v instanceof IntegerValue || v instanceof LongValue) return v.toString();
        if (v instanceof FloatValue) return String.valueOf(((FloatValue) v).value());
        if (v instanceof DoubleValue) return String.valueOf(((DoubleValue) v).value());
        return v.toString();
    }

    /* Value as JSON: a string for anything shown directly, a number for a reference to an object or array. */
    static String val(Value v, Deque<ObjectReference> work) {
        if (v == null) return q("null");
        if (v instanceof StringReference) return q("\"" + ((StringReference) v).value() + "\"");
        if (v instanceof ObjectReference) {
            ObjectReference o = (ObjectReference) v;
            String tn = o.referenceType().name();
            if (BOX.contains(tn)) {
                try { return q(prim(o.getValue(o.referenceType().fieldByName("value")))); } catch (Exception e) { return q(tn); }
            }
            int id = idOf(o);
            work.add(o);
            return String.valueOf(id);
        }
        return q(prim(v));
    }

    static int idOf(ObjectReference o) {
        Integer id = ids.get(o.uniqueID());
        if (id == null) { id = ids.size() + 1; ids.put(o.uniqueID(), id); }
        return id;
    }

    static String shortName(String n) {
        int i = n.lastIndexOf('.'); String s = i >= 0 ? n.substring(i + 1) : n;
        return s.replace('$', '.');
    }

    static String typeName(ReferenceType t) {
        if (t instanceof ArrayType) {
            String n = t.name();
            if (n.endsWith("[]")) { String base = n.substring(0, n.indexOf('[')); return shortName(base) + n.substring(n.indexOf('[')); }
        }
        return shortName(t.name());
    }

    static String objectJson(ObjectReference o, Deque<ObjectReference> work) {
        ReferenceType t = o.referenceType();
        StringBuilder b = new StringBuilder("{\"c\":" + q(typeName(t)));
        if (o instanceof ArrayReference) {
            ArrayReference a = (ArrayReference) o;
            b.append(",\"a\":[");
            List<Value> vs = a.length() > 0 ? a.getValues() : new ArrayList<Value>();
            for (int i = 0; i < vs.size() && i < 40; i++) { if (i > 0) b.append(','); b.append(val(vs.get(i), work)); }
            b.append(']');
            if (vs.size() > 40) b.append(",\"more\":" + (vs.size() - 40));
        } else if (isUser(t.name())) {
            b.append(",\"f\":[");
            boolean first = true;
            for (Field f : t.allFields()) {
                if (f.isStatic()) continue;
                if (!first) b.append(',');
                first = false;
                b.append('[').append(q(f.name())).append(',').append(val(o.getValue(f), work)).append(',').append(q(shortName(f.declaringType().name()))).append(']');
            }
            b.append(']');
        } else {
            b.append(",\"o\":1");
        }
        return b.append('}').toString();
    }

    static String snapshot(ThreadReference t, int lineOverride, String fileName, String exc) throws Exception {
        Deque<ObjectReference> work = new ArrayDeque<>();
        StringBuilder b = new StringBuilder("{");
        /* stack, outermost first */
        List<StackFrame> frames = t.frames();
        List<String> fr = new ArrayList<>();
        for (int i = frames.size() - 1; i >= 0; i--) {
            StackFrame f = frames.get(i);
            Location lc = f.location();
            if (!isUser(lc.declaringType().name())) continue;
            StringBuilder s = new StringBuilder("{\"m\":" + q(shortName(lc.declaringType().name()) + "." + lc.method().name()) + ",\"l\":" + lc.lineNumber());
            ObjectReference th = null;
            try { th = f.thisObject(); } catch (Exception e) { }
            if (th != null) s.append(",\"t\":" + val(th, work));
            s.append(",\"v\":[");
            boolean first = true;
            try {
                List<LocalVariable> vars = f.visibleVariables();
                for (LocalVariable lv : vars) {
                    if (!first) s.append(',');
                    first = false;
                    s.append('[').append(q(lv.name())).append(',').append(val(f.getValue(lv), work)).append(',').append(q(shortName(lv.typeName()))).append(']');
                }
            } catch (AbsentInformationException e) { }
            s.append("]}");
            fr.add(s.toString());
        }
        b.append("\"s\":[").append(String.join(",", fr)).append(']');
        /* static fields of every user class that has been loaded */
        StringBuilder st = new StringBuilder("{");
        boolean firstC = true;
        for (String cn : user) {
            ReferenceType rt = loaded.get(cn);
            if (rt == null) continue;
            if (cn.contains("$")) continue;
            List<Field> sf = new ArrayList<>();
            for (Field f : rt.fields()) if (f.isStatic() && !f.name().startsWith("$")) sf.add(f);
            if (!firstC) st.append(',');
            firstC = false;
            st.append(q(shortName(cn))).append(":{\"i\":").append(rt.isInitialized() ? 1 : 0).append(",\"f\":[");
            Map<Field, Value> vals = sf.isEmpty() ? new HashMap<Field, Value>() : rt.getValues(sf);
            boolean f1 = true;
            for (Field f : sf) {
                if (!f1) st.append(',');
                f1 = false;
                st.append('[').append(q(f.name())).append(',').append(val(vals.get(f), work)).append(',').append(q(f.isFinal() ? "final" : "")).append(']');
            }
            st.append("]}");
        }
        st.append('}');
        b.append(",\"st\":").append(st);
        /* every reachable object */
        Map<Integer, String> now = new TreeMap<>();
        Set<Integer> done = new HashSet<>();
        while (!work.isEmpty()) {
            ObjectReference o = work.poll();
            int id = idOf(o);
            if (!done.add(id)) continue;
            now.put(id, objectJson(o, work));
        }
        StringBuilder h = new StringBuilder("{");
        boolean fh = true;
        for (Map.Entry<Integer, String> e : now.entrySet()) {
            lastJson.put(e.getKey(), e.getValue()); everSeen.add(e.getKey());
            if (!fh) h.append(','); fh = false;
            h.append('"').append(e.getKey()).append("\":").append(e.getValue());
        }
        for (Integer id : everSeen) {
            if (now.containsKey(id)) continue;
            String j = lastJson.get(id);
            if (!fh) h.append(','); fh = false;
            h.append('"').append(id).append("\":").append(j.substring(0, j.length() - 1)).append(",\"g\":1}");
        }
        h.append('}');
        b.append(",\"h\":").append(h);
        String out = "";
        if (harness != null) {
            Value ov = harness.getValue(harness.fieldByName("out"));
            if (ov instanceof StringReference) out = ((StringReference) ov).value();
        }
        b.append(",\"o\":").append(q(out));
        if (fileName != null) b.append(",\"f\":").append(q(fileName));
        b.append(",\"l\":").append(lineOverride);
        if (exc != null) b.append(",\"x\":").append(q(exc));
        return b.append('}').toString();
    }

    static StepRequest step(EventRequestManager erm, ThreadReference t) {
        StepRequest sr = erm.createStepRequest(t, StepRequest.STEP_LINE, StepRequest.STEP_INTO);
        for (String p : new String[]{"java.*", "javax.*", "jdk.*", "sun.*", "com.sun.*"}) sr.addClassExclusionFilter(p);
        sr.addCountFilter(1);
        sr.enable();
        return sr;
    }

    public static void main(String[] args) throws Exception {
        String dir = args[0], mainClass = args[1];
        int max = Integer.parseInt(args[2]);
        try (DirectoryStream<Path> ds = Files.newDirectoryStream(Paths.get(dir), "*.class")) {
            for (Path p : ds) {
                String n = p.getFileName().toString().replace(".class", "");
                if (n.equals("Harness") || n.startsWith("Harness$")) continue;
                user.add(n);
            }
        }
        LaunchingConnector conn = Bootstrap.virtualMachineManager().defaultConnector();
        Map<String, Connector.Argument> ca = conn.defaultArguments();
        ca.get("main").setValue("Harness");
        ca.get("options").setValue("-cp " + dir + " -Xshare:auto");
        vm = conn.launch(ca);
        final Process pr = vm.process();
        Thread d1 = new Thread(() -> { try { pr.getInputStream().transferTo(OutputStream.nullOutputStream()); } catch (IOException e) { } });
        Thread d2 = new Thread(() -> { try { pr.getErrorStream().transferTo(OutputStream.nullOutputStream()); } catch (IOException e) { } });
        d1.setDaemon(true); d2.setDaemon(true); d1.start(); d2.start();
        EventRequestManager erm = vm.eventRequestManager();
        ClassPrepareRequest hp = erm.createClassPrepareRequest(); hp.addClassFilter("Harness"); hp.enable();
        for (String cn : user) { ClassPrepareRequest cp = erm.createClassPrepareRequest(); cp.addClassFilter(cn); cp.enable(); }
        ExceptionRequest er = erm.createExceptionRequest(null, false, true); er.addClassExclusionFilter("java.*"); er.enable();
        List<String> steps = new ArrayList<>();
        ThreadReference mainThread = null;
        String exc = null;
        boolean stopped = false;
        EventQueue q = vm.eventQueue();
        boolean alive = true;
        String lastFile = null;
        while (alive) {
            EventSet es = q.remove();
            boolean resume = true;
            for (Event ev : es) {
                if (ev instanceof ClassPrepareEvent) {
                    ReferenceType rt = ((ClassPrepareEvent) ev).referenceType();
                    if (rt.name().equals("Harness")) {
                        harness = rt;
                        Method m = rt.methodsByName("main").get(0);
                        Location first = m.allLineLocations().get(0);
                        for (Location l : m.allLineLocations()) { if (l.lineNumber() < first.lineNumber()) first = l; }
                        BreakpointRequest br = erm.createBreakpointRequest(first);
                        br.setSuspendPolicy(EventRequest.SUSPEND_ALL); br.enable();
                    } else loaded.put(rt.name(), rt);
                } else if (ev instanceof BreakpointEvent) {
                    mainThread = ((BreakpointEvent) ev).thread();
                    erm.deleteEventRequest(ev.request());
                    step(erm, mainThread);
                } else if (ev instanceof ExceptionEvent) {
                    ExceptionEvent ee = (ExceptionEvent) ev;
                    ObjectReference ex = ee.exception();
                    String msg = null;
                    try { Value mv = ex.getValue(ex.referenceType().fieldByName("detailMessage")); if (mv instanceof StringReference) msg = ((StringReference) mv).value(); } catch (Exception e) { }
                    exc = ex.referenceType().name() + (msg != null ? ": " + msg : "");
                    ThreadReference t = ee.thread();
                    Location lc = ee.location();
                    if (isUser(lc.declaringType().name()) && steps.size() < max) {
                        steps.add(snapshot(t, lc.lineNumber(), lc.sourceName(), exc));
                    }
                    stopped = true;
                } else if (ev instanceof StepEvent) {
                    StepEvent se = (StepEvent) ev;
                    erm.deleteEventRequest(se.request());
                    Location lc = se.location();
                    String cn = lc.declaringType().name();
                    if (isUser(cn)) {
                        if (steps.size() < max) steps.add(snapshot(se.thread(), lc.lineNumber(), lc.sourceName(), null));
                    } else if (cn.equals("Harness") && lc.method().name().equals("finish") && !harnessFinished) {
                        harnessFinished = true;
                        steps.add(snapshot(se.thread(), 0, null, null).replace("\"l\":0", "\"end\":1"));
                    }
                    if (!stopped && steps.size() < max) step(erm, se.thread());
                } else if (ev instanceof VMDeathEvent || ev instanceof VMDisconnectEvent) {
                    alive = false; resume = false;
                }
            }
            if (resume) es.resume();
        }
        StringBuilder out = new StringBuilder("{\"steps\":[");
        out.append(String.join(",", steps)).append("]");
        if (exc != null) out.append(",\"exception\":").append(q(exc));
        out.append("}");
        PrintStream ps = new PrintStream(new FileOutputStream(FileDescriptor.out), true, "UTF-8");
        ps.println(out);
        ps.flush();
        System.exit(0);
    }
}
