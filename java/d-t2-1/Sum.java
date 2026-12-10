public class Sum {
    int x, y, z;

    {
        System.out.println(x + y + z);
    }

    {
        x = 11;
        y = 36;
        z = 51;
        System.out.println(x + y + z);
    }

    public Sum(int x) {
        this.x = x;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y) {
        this(600);
        this.x = x;
        this.y = y;
        System.out.println(x + y + z);
    }

    public Sum(int x, int y, int z) {
        this(38, 90);
        this.x = x;
        this.y = y;
        this.z = z;
        System.out.println(x + y + z);
    }

    public static void main(String[] args) {
        Sum s = new Sum(90, 30, 30);
        System.out.println("done");
    }
}
