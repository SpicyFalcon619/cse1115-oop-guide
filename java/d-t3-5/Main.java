public class Main {
    public static void main(String[] args) {
        Employee e1 = new Employee();
        Employee e2 = new Employee(150);
        Employee e3 = e1;
        e3.salary += 20;
        Employee e4 = Employee.promote(e2);
        e4.salary += 20;
        e2 = Employee.promote(e1);
        System.out.println("e1=" + e1.salary + " e2=" + e2.salary + " e3=" + e3.salary + " e4=" + e4.salary);
        System.out.println("budget=" + Employee.budget + " " + e1.budget);
    }
}
