class Animal {
    void sleep() {
        System.out.println("Animal sleeps");
    }
}

class Bird extends Animal {
    void fly() {
        System.out.println("Bird flies");
    }
}

class Horse extends Animal {
    void sleep() {
        System.out.println("Horse sleeps standing up");
    }
}

public class CastDemo {
    public static void main(String[] args) {
        Animal a = new Bird();
        a.sleep();
        ((Bird) a).fly();
        Animal h = new Horse();
        h.sleep();
        if (h instanceof Bird) {
            ((Bird) h).fly();
        }
        Bird wrong = (Bird) h;
        wrong.fly();
    }
}
