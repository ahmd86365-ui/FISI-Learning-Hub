// b03_objekt
// e_mehrere_parameter

public class KapitalAnlegen
{
   public static void main(String[] args)
   {
      Sparkasse sparkasse = new Sparkasse();

      int       anfangsKapital = 1000;
      double    zinssatz       = 4;
      int       jahre          = 10;

      double    endKapital;

      endKapital = sparkasse.berechneEndKapital(anfangsKapital, zinssatz, jahre);
      System.out.println("Endkapital: " + endKapital);


   }
}