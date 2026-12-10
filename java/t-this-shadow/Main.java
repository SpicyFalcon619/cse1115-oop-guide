class Account {
    String owner;
    int id;

    Account(String owner, int id) {
        owner = owner;
        id = id;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account("Rashid", 7);
        System.out.println(a.owner);
        System.out.println(a.id);
    }
}
