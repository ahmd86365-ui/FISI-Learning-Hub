// u02_variable
// auf2.15

public class Bruttopreis
{
    public static void main(String[] args)
    {
        
        // Deklaration der Variablen
        
        int alterListenpreis;
        int neuerListenpreis;
        int nettopreis;
        int steuersatz;
        int mehrwertsteuer;
        int vomNettopreis;
        int Bruttopreis;

        // Initialisierung der Variablen

        alterListenpreis = 10;
        nettopreis = 100;
        steuersatz = 19;
        vomNettopreis = alterListenpreis;

        // Berechnungen

        neuerListenpreis = 100;
        nettopreis =neuerListenpreis;
        mehrwertsteuer = 19% vomNettopreis;
        Bruttopreis = nettopreis + mehrwertsteuer;

        // Ausgabe
        System.out.println(Bruttopreis);

    }
}