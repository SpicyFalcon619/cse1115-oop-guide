class OverloadDemo {
    void test() {
        System.out.println("No parameters");
    }

    void test(int a) {
        System.out.println("a: " + a);
    }

    double test(double a) {
        System.out.println("double a: " + a);
        return a * a;
    }
}

class Overload {
    public static void main(String[] args) {
        OverloadDemo ob = new OverloadDemo();
        ob.test();
        ob.test(10);
        double result = ob.test(123.25);
        System.out.println("Result of ob.test(123.25): " + result);
    }
}
