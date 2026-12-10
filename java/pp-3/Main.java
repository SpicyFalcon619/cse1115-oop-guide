class Student {
    static int totalStudents = 0;
    int roll = 100;

    static {
        totalStudents += 5;
        System.out.println("StaticBlockExecuted");
    }

    {
        totalStudents += 10;
        roll += totalStudents;
        System.out.println("InstanceBlockExecuted");
    }

    Student() {
        totalStudents += 15;
        roll += 5;
        System.out.println("ConstructorExecuted");
    }
}

class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student();
        Student s3 = s1;

        s2.totalStudents += 20;
        s3.roll += 30;

        System.out.println("s1-totalStudents=" + s1.totalStudents + ",s1-roll=" + s1.roll);
        System.out.println("s2-totalStudents=" + s2.totalStudents + ",s2-roll=" + s2.roll);
        System.out.println("s3-totalStudents=" + s3.totalStudents + ",s3-roll=" + s3.roll);
    }
}
