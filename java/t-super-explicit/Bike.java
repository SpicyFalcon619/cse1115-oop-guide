class Vehicle {
    Vehicle(String name) {
        System.out.println("Vehicle " + name + " is created.");
    }
}

class Bike extends Vehicle {
    Bike() {
        super("Bike");
        System.out.println("Bike is created.");
    }

    public static void main(String[] args) {
        Bike b = new Bike();
    }
}
