class MindGame {
    int a = 0;
    int b = 2;
    static int c = 0;
    static int d = 5;

    MindGame() {
        a = a - 1;
        b = b + 5;
        c = c + 1;
        d = d - 1;
    }

    static {
        c = c - 1;
        d = d + c;
    }

    {
        a = c + 1;
        b = b + d;
    }

    public void displayAB() {
        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }

    public void displayCD() {
        System.out.println("c = " + c);
        System.out.println("d = " + d);
    }
}

public class Main {
    public static void main(String[] args) {
        MindGame m1 = new MindGame();
        m1.displayAB();
        m1.displayCD();
    }
}
