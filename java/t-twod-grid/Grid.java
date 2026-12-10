public class Grid {
    public static void main(String[] args) {
        int[][] g = new int[2][3];
        for (int i = 0; i < g.length; i++) {
            for (int j = 0; j < g[i].length; j++) {
                g[i][j] = i * 3 + j;
            }
        }
        for (int[] row : g) {
            for (int x : row) {
                System.out.print(x + " ");
            }
            System.out.println();
        }
        int[][] h = new int[3][];
        System.out.println(h[1]);
        h[1] = new int[]{7, 8};
        System.out.println(h[1].length);
    }
}
