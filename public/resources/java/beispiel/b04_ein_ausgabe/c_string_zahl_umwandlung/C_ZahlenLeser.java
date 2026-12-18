// b04_ein_ausgabe
// c_string_zahl_umwandlung

import java.io.*;

public class C_ZahlenLeser
{
   public static void main(String[] args) throws Exception
   {
      InputStreamReader ein = new InputStreamReader(System.in);
      BufferedReader    puf = new BufferedReader(ein);

      String eingabe;
      int    zahl;
      int    ergebnis;



      System.out.println();
      System.out.print("Bitte eine ganze Zahl eingeben: ");

      eingabe = puf.readLine();           // Die Opration readLine()
                                          // liefert String.

      // Umwandlung zu zahl
      zahl = Integer.parseInt(eingabe);   // Umwandlung des String
                                          // in eine int.

      // Ergebnis anzeigen (zahl+3)       // Mit einer int kann man rechnen.
      ergebnis = zahl + 3;

      // Ergebnis anzeigen
      System.out.println("Drei dazu sind: " + ergebnis);


   }
}