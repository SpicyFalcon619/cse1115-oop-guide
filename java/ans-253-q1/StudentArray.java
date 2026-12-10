import java.util.Scanner;

class Student {
    String name;
    int id;
    double cgpa;

    Student(String name, int id, double cgpa) {
        this.name = name;
        this.id = id;
        this.cgpa = cgpa;
    }
}

public class StudentArray {
    public static void main(String[] args) {
        Scanner scn = new Scanner(System.in);

        Student[][] st = new Student[3][];

        st[0] = new Student[2];
        st[1] = new Student[1];
        st[2] = new Student[3];

        for (int r = 0; r < st.length; r++) {
            for (int c = 0; c < st[r].length; c++) {
                String name = scn.next();
                int id = scn.nextInt();
                double cgpa = scn.nextDouble();
                st[r][c] = new Student(name, id, cgpa);
            }
        }

        scn.close();

        for (Student[] row : st) {
            for (Student s : row) {
                System.out.print(s.name + ":" + s.id + ":" + s.cgpa + " ");
            }
            System.out.println();
        }
    }
}
