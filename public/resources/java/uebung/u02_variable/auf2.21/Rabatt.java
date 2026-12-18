// u02_variable
// auf2.21

public class Rabatt
{
    public static void main(String[] args)
    {
        
        // Deklaration der Variablen
        System.out.println();
        int listenpreis;
        int rabattsatz;
        double rabatt;
        double verkaufspreis;

        // Initialisierung der Variablen

        listenpreis = 400;
        rabattsatz = 10;

        // Berechnung
        rabatt = listenpreis * rabattsatz / 100.0;
        verkaufspreis = listenpreis - rabatt;

        System.out.println("Listenpreis: " + listenpreis);
        System.out.println("Rabattsatz: " + rabattsatz);
        System.out.println("Verkaufspreis: " + verkaufspreis);
        System.out.println();

                
        listenpreis = 1000;
        rabattsatz = 3;

        // Berechnung
        rabatt = listenpreis * rabattsatz / 100.0;
        verkaufspreis = listenpreis - rabatt;



        System.out.println("Listenpreis: " + listenpreis);
        System.out.println("Rabattsatz: " + rabattsatz);
        System.out.println("Verkaufspreis: " + verkaufspreis);




    


        // Ausgabe
        System.out.println(verkaufspreis);

    }
}