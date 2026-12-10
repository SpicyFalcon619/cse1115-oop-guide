public class Main {

    public static void main(String[] args) {
        Employee e1 = new Employee();
        Employee e2 = new Employee(300);

        Employee e3 = e1;
        e3.salary += 10;

        Employee e4 = Employee.promote(e2);
        e4.salary += 5;

        e2 = Employee.promote(e1);

        System.out.println("e1 sal=" + e1.salary);
        System.out.println("e2 sal=" + e2.salary);
        System.out.println("e3 sal=" + e3.salary);
        System.out.println("e4 sal=" + e4.salary);
        System.out.println("budget 0=" + Employee.budget);
        System.out.println("budget 1=" + e1.budget);
    }
}
