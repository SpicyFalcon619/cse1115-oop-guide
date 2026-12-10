class Student {
    String name;
    double cgpa;

    Student(String name, double cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}

public class Defaults {
    public static void main(String[] args) {
        int[] marks = new int[3];
        Student[] list = new Student[2];
        System.out.println(marks[0]);
        System.out.println(list[0]);
        list[0] = new Student("Rashid", 3.5);
        System.out.println(list[0].name);
        System.out.println(list[1].name);
    }
}
