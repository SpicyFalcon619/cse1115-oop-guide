public class Main {
    static void change(int[] a, int x) {
        a[0] = a[0] + x;
        x = x + 100;
    }

    static void reset(int[] a) {
        a = new int[]{27, 28};
        a[1] = a[1] + 1;
    }

    static int twice(int x) {
        x = x * 2;
        return x;
    }

    public static void main(String[] args) {
        int[] arr = {6, 7};
        int n = 5;
        change(arr, n);
        System.out.println(arr[0] + " " + n);
        reset(arr);
        System.out.println(arr[0] + " " + arr[1]);
        int m = twice(n + 2);
        System.out.println(m + " " + n);
    }
}
