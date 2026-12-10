public class Employee {
    static int budget = 6100;
    int salary = 400;

    Employee() {
        System.out.println("no-arg constructor");
        salary += 100;
        budget -= 100;
    }

    Employee(int s) {
        System.out.println("one-arg constructor");
        salary = s;
        budget -= 50;
    }

    static Employee promote(Employee e) {
        e.salary += 150;
        budget += 2;
        return e;
    }
}
