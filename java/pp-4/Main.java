class Employee {
    static int companyCount = 0;
    int empId = 500;

    static {
        companyCount += 8;
        System.out.println("StaticBlockofEmployee");
    }

    {
        companyCount += 12;
        empId += companyCount;
        System.out.println("InstanceBlockofEmployee");
    }

    Employee() {
        companyCount += 25;
        empId += 10;
        System.out.println("EmployeeConstructor");
    }
}

class Main {
    public static void main(String[] args) {
        Employee e1 = new Employee();
        Employee e2 = new Employee();
        Employee e3 = e2;
        e1.companyCount += 30;
        e3.empId += 40;
        System.out.println("e1-companyCount=" + e1.companyCount + ",e1-empId=" + e1.empId);
        System.out.println("e2-companyCount=" + e2.companyCount + ",e2-empId=" + e2.empId);
        System.out.println("e3-companyCount=" + e3.companyCount + ",e3-empId=" + e3.empId);
    }
}
