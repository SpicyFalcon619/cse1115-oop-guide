class A {
    static int n = 7;
    int v = 5;

    static {
        System.out.println("A static");
    }

    {
        v += n;
        System.out.println("A block, v = " + v);
    }

    A() {
        System.out.println("A()");
        show();
    }

    void show() {
        System.out.println("A.show v = " + v);
    }
}

class B extends A {
    int w = 7;

    static {
        System.out.println("B static");
    }

    B() {
        System.out.println("B()");
        w += v + 3;
    }

    void show() {
        System.out.println("B.show w = " + w);
    }
}

public class Main {
    public static void main(String[] args) {
        new B();
        A a = new B();
        a.show();
    }
}
