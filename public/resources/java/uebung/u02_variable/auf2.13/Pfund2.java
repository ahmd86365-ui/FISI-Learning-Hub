// u02_variable
// auf2.13

public class Pfund2
{
    public static void main(String[] args)
    {
        double faktor;
        double pfund;
        double euro;

        faktor = 0.7583;
        pfund= 1000.0;

        euro = pfund / faktor;

        System.out.println("Euro-Betrag:");
        System.out.println("=============");
        System.out.println(euro);
        System.out.println();
        System.out.println("Pfund-Betrag:");
        System.out.println("==============");
        System.out.println(pfund);
    }
}