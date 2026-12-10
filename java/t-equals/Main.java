class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

class Pt2 {
    int x, y;

    Pt2(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Pt2)) {
            return false;
        }
        Pt2 p = (Pt2) o;
        return x == p.x && y == p.y;
    }
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(1, 2);
        Point b = new Point(1, 2);
        Point e = a;
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(a == e);
        Pt2 c = new Pt2(1, 2);
        Pt2 d = new Pt2(1, 2);
        System.out.println(c == d);
        System.out.println(c.equals(d));
        System.out.println(c);
    }
}
