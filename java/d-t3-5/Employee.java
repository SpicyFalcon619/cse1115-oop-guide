public class Employee {
    static int budget = 3600;
    int salary = 500;

    Employee() {
        System.out.println("no-arg constructor");
        salary += 75;
        budget -= 200;
    }

    Employee(int s) {
        System.out.println("one-arg constructor");
        salary = s;
        budget -= 50;
    }

    static Employee promote(Employee e) {
        e.salary += 75;
        budget += 4;
        return e;
    }
}
