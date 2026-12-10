class Animal {
    private String name;

    public Animal(String name) {
        this.name = name;
    }

    public void speak() {
        System.out.println("Some animal sound");
    }

    public String getName() {
        return name;
    }
}

class Dog extends Animal {
    private String breed;

    public Dog(String name, String breed) {
        super(name);
        this.breed = breed;
    }

    @Override
    public void speak() {
        System.out.println(getName() + " says Woof!");
    }

    public void fetch() {
        System.out.println(getName() + " fetches the ball.");
    }
}

public class TestInheritance {
    public static void main(String[] args) {
        Animal a = new Dog("Rex", "German Shepherd");
        a.speak();
        ((Dog) a).fetch();
    }
}
