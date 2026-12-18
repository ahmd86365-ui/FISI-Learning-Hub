// b04_ein_ausgabe
// d_string_auswertung

public class B_ZiffernUnicode
{
   public static void main(String[] args)
   {
      int unicode;

      unicode = "98765".charAt(2); // An Position 2 befindet
                                   // sich das Zeichen "7".
                                   // Sein Unicode ist 55.

      System.out.println();
      System.out.println("Unicode-Nummer: " + unicode);

      // Wenn aus dem Unicode des Zifferzeichens
      // der Zahlenwert ermittelt werden soll, muss
      // einfach 48 abgezogen werden.

      int zahlenwert = unicode - 48;
      System.out.println("Zahlenwert: " + zahlenwert); // 7
   }
}