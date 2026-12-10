public class Sum {
    int x, y, z;

    {
        System.out.println(x + y + z);
    }

    {
        x = 13;
        y = 21;
        z = 54;
        System.out.println(x + y + z);
    }

    public Sum(int x) {
        this.x = x;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y) {
        this(200);
        this.x = x;
        this.y = y;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y, int z) {
        this(31, 60);
        this.x = x;
        this.y = y;
        this.z = z;
        System.out.println(x + y + z);
    }

    public static void main(String[] args) {
        Sum s = new Sum(80, 20, 30);
        System.out.println("done");
    }
}
