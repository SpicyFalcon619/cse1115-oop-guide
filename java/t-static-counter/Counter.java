class Counter {
    static int count = 0;
    int mine = 0;

    Counter() {
        count++;
        mine++;
    }

    public static void main(String[] args) {
        Counter c1 = new Counter();
        Counter c2 = new Counter();
        Counter c3 = new Counter();
        System.out.println(count);
        System.out.println(c1.mine + " " + c2.mine + " " + c3.mine);
    }
}
