// u02_variable
// auf2.14

public class Preissenkung
{
    public static void main(String[] args)
    {
        
        // Deklaration der Variablen
        
        int preis1;
        int preis2;
        int gesamtpreis;
        int preissenkung;
        int endpreis;

        // Initialisierung der Variablen

        preis1 = 70;
        preis2 = 30;
        preissenkung = -20;

        // Berechnungen

        gesamtpreis = preis1 + preis2;
        endpreis = gesamtpreis - preissenkung;

        // Ausgabe
        System.out.println(endpreis);

    }
}