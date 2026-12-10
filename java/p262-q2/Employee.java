public class Employee {
    static int budget = 5000;
    int salary = 200;

    Employee() {
        System.out.println("No params Constructor");
        salary += 50;
        budget -= 100;
    }

    Employee(int s) {
        System.out.println("One param Constructor");
        salary = s;
        budget -= 50;
    }

    static Employee promote(Employee e) {
        e.salary += 100;
        budget += 50;
        return e;
    }
}
