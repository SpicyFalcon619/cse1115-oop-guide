class Phone {
    final String company;
    final int launch_year;
    private String chip;
    double price;
    private String imei_no;

    public Phone(String company, int launch_year, double price) {
        this.company = company;
        this.launch_year = launch_year;
        this.price = price;
    }

    public void setChip(String chip) {
        this.chip = chip;
    }

    public String getChip() {
        return chip;
    }

    public void setImeiNo(String imei_no) {
        this.imei_no = imei_no;
    }

    public String getImeiNo() {
        return imei_no;
    }
}

public class PhoneInfo {
    public static void main(String[] args) {
        Phone phone = new Phone("Samsung", 2024, 35000);
        phone.setChip("Qualcom snapdragon");
        phone.price = 45000;
        phone.setImeiNo("54654684");
        System.out.println(phone.company + " " + phone.launch_year + " " + phone.getChip() + " " + phone.price + " " + phone.getImeiNo());
    }
}
