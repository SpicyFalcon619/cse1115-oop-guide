class Shape {
    int length, width, height;

    Shape() {
        this(10, 10, 10);
    }

    Shape(int width, int height) {
        this(width, height, 0);
    }

    Shape(int width, int height, int length) {
        this.width = width;
        this.height = height;
        this.length = length;
    }

    Shape(Shape other) {
        this(other.width, other.height, other.length);
    }

    void show() {
        System.out.println("width=" + width + " height=" + height + " length=" + length);
    }
}

public class Check {
    public static void main(String[] args) {
        Shape shape1 = new Shape();
        Shape shape2 = new Shape(5, 10);
        Shape shape3 = new Shape(3, 6, 9);
        Shape shape4 = new Shape(shape3);
        shape1.show();
        shape2.show();
        shape3.show();
        shape4.show();
    }
}
