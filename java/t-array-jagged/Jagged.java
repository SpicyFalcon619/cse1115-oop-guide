public class Jagged {
    public static void main(String[] args) {
        int[][] two = new int[3][];
        two[0] = new int[]{1, 2, 4, 6, 7};
        two[1] = new int[]{3, -1};
        two[2] = new int[]{9, 2, 6};
        int sum = 0;
        for (int i = 0; i < two.length; i++) {
            for (int j = 0; j < two[i].length; j++) {
                sum += two[i][j];
            }
            System.out.println("row " + i + " has " + two[i].length + " numbers, sum so far " + sum);
        }
        System.out.println("total = " + sum);
    }
}
