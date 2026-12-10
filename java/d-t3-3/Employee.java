public class Employee {
    static int budget = 5000;
    int salary = 500;

    Employee() {
        System.out.println("no-arg constructor");
        salary += 50;
        budget -= 100;
    }

    Employee(int s) {
        System.out.println("one-arg constructor");
        salary = s;
        budget -= 50;
    }

    static Employee promote(Employee e) {
        e.salary += 100;
        budget += 3;
        return e;
    }
}
