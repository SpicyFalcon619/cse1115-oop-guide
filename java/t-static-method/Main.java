class Student {
    int id;
    static String courseName = "java";

    Student(int id) {
        this.id = id;
    }

    static void showCourse() {
        System.out.println(courseName);
    }

    void showAll() {
        System.out.println(id + " takes " + courseName);
    }
}

public class Main {
    public static void main(String[] args) {
        Student.showCourse();
        Student s = new Student(7);
        s.showAll();
        s.showCourse();
    }
}
