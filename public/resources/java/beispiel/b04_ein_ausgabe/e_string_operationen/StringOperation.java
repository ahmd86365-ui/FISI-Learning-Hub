// b04_ein_ausgabe
// e_string_operationen

public class StringOperation
{
   public static void main(String[] args)
   {
      // indexOf
      System.out.println();
      System.out.println("ADAC".indexOf("A"));      //  0
      System.out.println("ADAC".indexOf("AC"));     //  2
      System.out.println("ADAC".indexOf("X"));      // -1

      // substring
      System.out.println();
      System.out.println("ADAC".substring(1, 3));   // DA
      // substring von 1 bis VOR 3.

      // replace() ist ueberladen:
      String musikBand = "ACDC";
      musikBand = musikBand.replace("CD", "DA");    // ADAC
      System.out.println();
      System.out.println(musikBand);

      System.out.println("aBBa".replace('a','A')); // ABBA

      System.out.println("1239567".replace('9', '4')); // 1234567
   }
}








