class Gadget {
    int a = initA();
    int b;

    {
        b = 20;
        System.out.println("instance block runs, a = " + a);
    }

    Gadget() {
        System.out.println("constructor runs, a = " + a + ", b = " + b);
    }

    int initA() {
        System.out.println("field initialiser runs");
        return 10;
    }
}

public class Main {
    public static void main(String[] args) {
        new Gadget();
        new Gadget();
    }
}
