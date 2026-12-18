// u02_variable
// auf2.20

public class Sparvertrag
{
    public static void main(String[] args)
    {
        //----Deklarartion-------(1)-----------------//

        int sparbetrag;
        int zinssatz;
        double zinsen;
        double endkapital;
        
        
        System.out.println();


        //-----Initialisierung----(1)------------------//
        sparbetrag = 800;
        zinssatz = 5;


        //----Berechnung----------(1)------------------//
        zinsen = sparbetrag * zinssatz / 100.0;
        endkapital = sparbetrag + zinsen;


        //----Ausgabe-------------(1)-----------------//
        System.out.println("Sparbetrag: " + sparbetrag);
        System.out.println("Zinssatz: " + zinssatz);
        System.out.println("Endkapital: " + endkapital);

        
        System.out.println();


        //-----Initialisierung----(2)-----------------//
        sparbetrag = 1500;
        zinssatz = 2;


        //------Berechnung--------(2)----------------//
        zinsen = sparbetrag * zinssatz / 100.0;
        endkapital = sparbetrag + zinsen;


 

        //----Ausgabe-------------(2)-----------------//
        System.out.println("Sparbetrag: " + sparbetrag);
        System.out.println("Zinssatz: " + zinssatz);
        System.out.println("Endkapital: " + endkapital);
        
    }
}