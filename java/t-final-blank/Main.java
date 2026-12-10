class Student {
    final String STUDENT_ID;
    final double MAX_CGPA = 4.0;
    String name;

    Student(String id, String name) {
        this.STUDENT_ID = id;
        this.name = name;
    }

    void display() {
        System.out.println(STUDENT_ID + " " + name + " max " + MAX_CGPA);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("S12345", "Alice");
        s1.display();
        s1.name = "Alicia";
        s1.display();
    }
}
