class Pick {
    static void f(int x) {
        System.out.println("f(int)");
    }

    static void f(long x) {
        System.out.println("f(long)");
    }

    static void f(double x) {
        System.out.println("f(double)");
    }

    static void f(Object x) {
        System.out.println("f(Object)");
    }

    public static void main(String[] args) {
        byte b = 5;
        char c = 'a';
        f(b);
        f(c);
        f(7);
        f(7L);
        f(7.5f);
        f(2.5);
        f("hi");
    }
}
