// u02_variable
// auf2.18

public class Kredit
{
    public static void main(String[] args)
    {
        
        // Deklaration der Variablen
        
        int kredit = 0;
        int zinsen = 0;
        int rueckzahlung = 0;
        int restschuld = 0;
    
        // Berechnungen

        kredit = 3000;
        restschuld = kredit + zinsen;
        zinsen = 100;
        restschuld = kredit +- rueckzahlung;
        rueckzahlung = 1000;


        // Ausgabe
        System.out.println(restschuld);

    }
}