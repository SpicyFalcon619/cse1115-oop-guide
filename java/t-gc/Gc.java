class BankAccount {
    String name;

    BankAccount(String name) {
        this.name = name;
    }
}

public class Gc {
    public static void main(String[] args) {
        BankAccount accountR = new BankAccount("Rashid");
        BankAccount accountK = new BankAccount("Kashem");
        accountR = accountK;
        accountK = null;
        accountR = null;
    }
}
