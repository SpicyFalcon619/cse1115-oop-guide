class Parent {
    public void display() {
        System.out.println("Display in Parent");
    }
}

class Child extends Parent {
    public void display() {
        super.display();
        System.out.println("Display in Child");
    }
}

public class TestOverriding {
    public static void main(String[] args) {
        Parent p = new Parent();
        p.display();
        Child c = new Child();
        c.display();
    }
}
