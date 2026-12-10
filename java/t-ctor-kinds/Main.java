class Student {
    String name = "";
    int id = 100;
    double cgpa;

    Student() {
    }

    Student(String name, int id, double cgpa) {
        this.name = name;
        this.id = id;
        this.cgpa = cgpa;
    }

    Student(String n, int i) {
        this.name = n;
        this.id = i;
        this.cgpa = -1;
    }

    Student(Student s) {
        name = s.name;
        id = s.id;
        cgpa = s.cgpa;
    }

    void display() {
        System.out.println(name + " " + id + " " + cgpa);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Sakib", 12, 3.33);
        Student s3 = new Student();
        Student s4 = new Student("Sahil", 12);
        Student s5 = new Student(s4);
        s1.display();
        s3.display();
        s4.display();
        s5.display();
    }
}
