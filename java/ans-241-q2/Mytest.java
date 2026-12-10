class Myparent {
    protected int p;

    public Myparent() {
    }

    public Myparent(int p) {
        this.p = p;
    }

    public int myfunction() {
        return p * p;
    }

    public void set_p(int Q) {
        p = Q;
    }

    public double myroot() {
        return Math.sqrt(p);
    }
}

class Mychild extends Myparent {
    public Mychild() {
    }

    public Mychild(int K) {
        super(K);
    }

    public int myfunction() {
        return p * p + 1;
    }
}

public class Mytest {
    public static void main(String[] args) {
        Myparent c1, c2;
        c1 = new Mychild(2);
        c2 = new Mychild();
        c2.set_p(2);
        int x = c2.myfunction();
        double y = ((Mychild) c1).myroot();
        System.out.println("x = " + x + ", y = " + y);
    }
}
