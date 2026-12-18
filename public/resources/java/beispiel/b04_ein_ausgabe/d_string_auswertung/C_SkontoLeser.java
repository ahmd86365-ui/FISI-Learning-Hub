// b04_ein_ausgabe
// d_string_auswertung

import java.io.*;

public class C_SkontoLeser
{
   public static void main(String[] args) throws Exception
   {
      InputStreamReader ein = new InputStreamReader(System.in);
      BufferedReader    puf = new BufferedReader(ein);

      double listenpreis = 200.0;
      String eingabe;
      int    unicode;
      int    skontoProzentsatz;
      double skontoBetrag;

      System.out.println();
      System.out.println("Listenpreis: " + listenpreis);
      System.out.println();
      System.out.println("Bitte Zahlungskonditionen eingeben.");
      System.out.println("Benutzen Sie folgende Form: ");
      System.out.println("Skonto x Prozent");
      System.out.println();

      eingabe = puf.readLine();             // Einlesen des
                                            // Antwortsatzes.

      unicode = eingabe.charAt(7);          // Auslesen der
                                            // Unicodenummer des
                                            // Zeichens, das im
                                            // String an der
                                            // Position  7 steht.

      skontoProzentsatz = unicode - 48;     // Berechnung des 
                                            // Zahlenwerts aus der
                                            // Unicodenummer.

      skontoBetrag = listenpreis * skontoProzentsatz / 100;

      System.out.println();
      System.out.println("Skonto " + skontoBetrag + " Euro");
   }
}