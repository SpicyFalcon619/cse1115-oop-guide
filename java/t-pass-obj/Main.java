class Test {
    String testName;
    float score;

    Test(String n, float s) {
        testName = n;
        score = s;
    }

    void display() {
        System.out.println("TestName: " + testName + " ; Score: " + score);
    }
}

public class Main {
    public static void main(String[] args) {
        Test t = new Test("CT1", 10);
        t.display();
        updateScore(t, 15.0f);
        System.out.println("After Update:");
        t.display();
    }

    static void updateScore(Test test, float newScore) {
        test.score = newScore;
    }
}
