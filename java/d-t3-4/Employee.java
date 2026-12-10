public class Employee {
    static int budget = 2300;
    int salary = 400;

    Employee() {
        System.out.println("no-arg constructor");
        salary += 100;
        budget -= 200;
    }

    Employee(int s) {
        System.out.println("one-arg constructor");
        salary = s;
        budget -= 25;
    }

    static Employee promote(Employee e) {
        e.salary += 50;
        budget += 2;
        return e;
    }
}
