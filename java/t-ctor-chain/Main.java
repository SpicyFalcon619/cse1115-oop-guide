class Box {
    double width, height, depth;

    Box(double w, double h, double d) {
        width = w;
        height = h;
        depth = d;
    }

    Box(double len) {
        this(len, len, len);
    }

    double volume() {
        return width * height * depth;
    }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box(10, 8, 5);
        System.out.println("Volume of Box: " + b.volume());
        Box c = new Box(5);
        System.out.println("Volume of Cube: " + c.volume());
    }
}
