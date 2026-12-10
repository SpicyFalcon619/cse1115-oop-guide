class Counter {
    static int count = 1;
    int id = 5;

    static {
        count += 1;
        System.out.println("static block");
    }

    {
        count += 2;
        id += count;
        System.out.println("instance block");
    }

    Counter() {
        count += 7;
        id += 3;
        System.out.println("constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        Counter t1 = new Counter();
        Counter t2 = new Counter();
        Counter t3 = t1;
        t2.count += 10;
        t3.id += 4;
        System.out.println("t1: " + t1.count + " " + t1.id);
        System.out.println("t2: " + t2.count + " " + t2.id);
        System.out.println("t3: " + t3.count + " " + t3.id);
    }
}
