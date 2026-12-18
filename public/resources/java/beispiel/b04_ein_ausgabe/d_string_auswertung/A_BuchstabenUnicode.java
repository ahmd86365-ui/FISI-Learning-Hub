// b04_ein_ausgabe
// d_string_auswertung

public class A_BuchstabenUnicode
{
   public static void main(String[] args)
   {
      // Jedes String-Objekt stellt die Operation charAt() zur
      // Verfuegung.

      // Die Operation charAt() benoetigt einen int-Wert als
      // Parameter.
      // Dieser Parameter gibt die Position eines Zeichens im
      // String an. Diese Positions-Nummer wird in der Regel
      // als Index bezeichnet.

      // Das erste Zeichen des Strings hat die Positions-Nr 0.
      // Das zweite Zeichen des Strings hat die Positions-Nr 1.
      // Das dritte Zeichen des Strings hat die Positions-Nr 2.
      // Usw.
       

      // Wenn an die Operation charAt() eine Positions-Nummer
      // uebergeben wird, die groesser ist als die groesste
      // Position, die im String vorkommt, bricht das Programm
      // mit einer StringIndexOutOfBoundsException ab.

      // Die Operation charAt() liefert einen char-Wert als
      // Rueckgabewert. Dieser Wert ist der Unicode des
      // Zeichens, das an der angegebenen Position steht.
      // Die ersten 128 Unicode-Nummern sind identisch mit
      // dem ASCII-Code.

      int unicode;

      unicode = "ABCDE".charAt(2);   // An Position 2 befindet
				                         // sich das Zeichen "C"
      				                   // s
      ein Unicode ist 67.

      System.out.println();
      System.out.println("Unicode-Nummer: " + unicode);
   }
}



