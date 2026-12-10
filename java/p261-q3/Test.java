class Test {
    static int count = 0;
    int id = 1;

    static {
        count += 2;
        System.out.println("Static Block");
    }

    {
        count += 3;
        id += count;
        System.out.println("Instance Block");
    }

    Test() {
        count += 5;
        id += 2;
        System.out.println("Constructor");
    }
}
