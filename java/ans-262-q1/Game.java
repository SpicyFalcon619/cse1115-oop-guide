class Enemy {
    private String name;
    private int health = 200;

    Enemy(String name) {
        this.name = name;
    }

    String getName() {
        return name;
    }

    int getHealth() {
        return health;
    }

    void reduceHealth(int damage) {
        health = Math.max(0, health - damage);
    }
}

class Player {
    private final String name;
    private int attackPower;

    Player(String name, int attackPower) {
        this.name = name;
        this.attackPower = attackPower;
    }

    String getName() {
        return name;
    }

    void hit(Enemy enemy) {
        enemy.reduceHealth(attackPower);
    }
}

public class Game {
    public static void main(String[] args) {
        Enemy enemy = new Enemy("Demon");
        Player[] players = new Player[5];
        players[0] = new Player("Player 1", 40);
        players[1] = new Player("Player 2", 30);
        players[2] = new Player("Player 3", 60);
        players[3] = new Player("Player 4", 50);
        players[4] = new Player("Player 5", 40);

        boolean defeated = false;
        for (Player p : players) {
            p.hit(enemy);
            if (!defeated) {
                System.out.println(p.getName() + " attacked! Enemy health: " + enemy.getHealth());
                if (enemy.getHealth() == 0) {
                    System.out.println(enemy.getName() + " has been defeated!");
                    defeated = true;
                }
            }
        }
    }
}
