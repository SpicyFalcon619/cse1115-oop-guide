class Counter {
    int n;

    Counter(int n) {
        this.n = n;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c = new Counter(1);
        bump(c);
        System.out.println("after bump: " + c.n);
        replace(c);
        System.out.println("after replace: " + c.n);
    }

    static void bump(Counter p) {
        p.n = p.n + 10;
    }

    static void replace(Counter p) {
        p = new Counter(99);
        p.n = p.n + 1;
    }
}
