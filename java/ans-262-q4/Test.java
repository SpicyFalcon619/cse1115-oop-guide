class Staff {
    String name;

    Staff(String name) {
        this.name = name;
    }

    void checkIn() {
        System.out.println(name + " checked in at the main gate");
    }
}

class Teacher extends Staff {
    Teacher(String name) {
        super(name);
    }

    void checkIn() {
        System.out.println(name + " checked in at the staff room");
    }

    void takeClass() {
        System.out.println(name + " is teaching a class");
    }
}

class Guard extends Staff {
    Guard(String name) {
        super(name);
    }

    void checkIn() {
        System.out.println(name + " checked in at the security post");
    }

    void patrol() {
        System.out.println(name + " is patrolling the campus");
    }
}

public class Test {
    public static void main(String[] args) {
        Staff[] staff = new Staff[3];
        staff[0] = new Teacher("Rafiq");
        staff[1] = new Guard("Karim");
        staff[2] = new Teacher("Nasrin");

        for (Staff s : staff) {
            s.checkIn();
            if (s instanceof Teacher) {
                ((Teacher) s).takeClass();
            } else if (s instanceof Guard) {
                ((Guard) s).patrol();
            }
        }
    }
}
