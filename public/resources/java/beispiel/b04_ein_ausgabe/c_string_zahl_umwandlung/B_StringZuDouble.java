// b04_ein_ausgabe
// c_string_zahl_umwandlung


import java.io.*;


public class B_StringZuDouble
{
    public static void main(String[] args)
    {
        System.out.println("7.5" + "1.3");
        System.out.println( 7.5  +  1.3 );

        // Die Java-Bibliothek enthalten eine Klasse Double.
        // Die Klasse Double stellt eine opration parseDouble()
        // zur Verfuegung.
        // Diese Opration kann einen String, der die Form einer
        // "Kommazahl" hat (aber mit Punkt statt Komma), in eine 
        // echte Zahl vom Typ double umwandeln.

        double zahl1 = Double.parseDouble("7.5");
        double zahl2 = Double.parseDouble("1.3");
       
        System.out.println(zahl1 + zahl2);






    }
    

}