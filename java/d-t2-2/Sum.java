public class Sum {
    int x, y, z;

    {
        System.out.println(x + y + z);
    }

    {
        x = 16;
        y = 36;
        z = 52;
        System.out.println(x + y + z);
    }

    public Sum(int x) {
        this.x = x;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y) {
        this(900);
        this.x = x;
        this.y = y;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y, int z) {
        this(37, 30);
        this.x = x;
        this.y = y;
        this.z = z;
        System.out.println(x + y + z);
    }

    public static void main(String[] args) {
        Sum s = new Sum(40, 80, 40);
        System.out.println("done");
    }
}
