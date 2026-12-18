// u02_variable
// auf2.12

public class Pfund2
{
    public static void main(String[] args)
    {
        double faktor;
        double pfund;
        double euro;

        faktor = 0.7583;
        euro = 1000.0;

        pfund = euro * faktor;

        System.out.println("Euro-Betrag:");
        System.out.println("=============");
        System.out.println(euro);
        System.out.println();
        System.out.println("Pfund-Betrag:");
        System.out.println("==============");
        System.out.println(pfund);
    }
}