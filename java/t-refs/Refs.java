class BankAccount {
    String name;
    double balance;

    BankAccount(String name, double balance) {
        this.name = name;
        this.balance = balance;
    }

    void deposit(double amount) {
        balance = balance + amount;
    }
}

public class Refs {
    public static void main(String[] args) {
        BankAccount r = new BankAccount("Rashid", 1000);
        BankAccount k = new BankAccount("Kashem", 1000);
        k.deposit(2000);
        BankAccount x = k;
        x.deposit(500);
        System.out.println(k.balance);
        System.out.println(r.balance);
        r = k;
        r.name = "Changed";
        System.out.println(k.name);
        x = null;
    }
}
