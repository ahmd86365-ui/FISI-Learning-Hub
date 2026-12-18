// u02_variable
// auf2.16

public class Vertriebspauschale
{
    public static void main(String[] args)
    {
        
        // Deklaration der Variablen
        
        int grundgehalt = 0;
        int umsatz = 0;
        int vertriebspauschale = 0;
        int zehnProzent = 0;
        int auszahlung = 0;
    

        // Initialisierung der Variablen

        grundgehalt = 3000;
        umsatz = 10000;
        vertriebspauschale = 500;

        // Berechnungen

        vertriebspauschale = umsatz * zehnProzent;
        auszahlung = grundgehalt + vertriebspauschale;

        // Ausgabe
        System.out.println(auszahlung);

    }
}