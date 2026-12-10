public class Main {
    static void change(int[] a, int x) {
        a[0] = a[0] + x;
        x = x + 100;
    }

    static void reset(int[] a) {
        a = new int[]{29, 26};
        a[1] = a[1] + 1;
    }

    static int twice(int x) {
        x = x * 2;
        return x;
    }

    public static void main(String[] args) {
        int[] arr = {6, 6};
        int n = 4;
        change(arr, n);
        System.out.println(arr[0] + " " + n);
        reset(arr);
        System.out.println(arr[0] + " " + arr[1]);
        int m = twice(n + 7);
        System.out.println(m + " " + n);
    }
}
