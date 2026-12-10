class Counter {
    static int count = 3;
    int id = 7;

    static {
        count += 1;
        System.out.println("static block");
    }

    {
        count += 3;
        id += count;
        System.out.println("instance block");
    }

    Counter() {
        count += 4;
        id += 2;
        System.out.println("constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        Counter t1 = new Counter();
        Counter t2 = new Counter();
        Counter t3 = t1;
        t2.count += 9;
        t3.id += 6;
        System.out.println("t1: " + t1.count + " " + t1.id);
        System.out.println("t2: " + t2.count + " " + t2.id);
        System.out.println("t3: " + t3.count + " " + t3.id);
    }
}
