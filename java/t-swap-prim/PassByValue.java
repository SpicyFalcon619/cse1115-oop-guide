public class PassByValue {
    public static void main(String[] args) {
        int a = 10, b = 20;
        System.out.println("a=" + a + " b=" + b);
        swap(a, b);
        System.out.println("a=" + a + " b=" + b);
    }

    static void swap(int num1, int num2) {
        int temp = num1;
        num1 = num2;
        num2 = temp;
    }
}
