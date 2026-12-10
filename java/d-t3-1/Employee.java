public class Employee {
    static int budget = 7500;
    int salary = 200;

    Employee() {
        System.out.println("no-arg constructor");
        salary += 50;
        budget -= 50;
    }

    Employee(int s) {
        System.out.println("one-arg constructor");
        salary = s;
        budget -= 25;
    }

    static Employee promote(Employee e) {
        e.salary += 75;
        budget += 8;
        return e;
    }
}
