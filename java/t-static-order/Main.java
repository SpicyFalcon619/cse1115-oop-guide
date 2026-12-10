class Demo {
    static int total = 10;
    int mine = 1;

    static {
        System.out.println("static block, total = " + total);
        total = 20;
    }

    {
        System.out.println("instance block, mine = " + mine);
    }

    Demo() {
        System.out.println("constructor");
    }

    static void hello() {
        System.out.println("static method, total = " + total);
    }
}

public class Main {
    static {
        System.out.println("Main static block");
    }

    public static void main(String[] args) {
        System.out.println("main starts");
        Demo.hello();
        new Demo();
        new Demo();
    }
}
