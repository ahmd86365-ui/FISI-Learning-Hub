// u04_ein_ausgabe
// auf4.01

public class Kalkulation
{
   public static void main(String[] args)
   {
      // Deklaration&initialisierung
      double selbstkosten      = 800.00;
      int gewinnProzent        =     25;
      int skontoProzent        =      2;
      int ustProzent           =     19;

      // Berechnungen Gewinn
      double gewinn              = selbstkosten * gewinnProzent / 100;
      double barverkauf          = selbstkosten + gewinn;

      // Berechnungen Skonto
      double verkaufsskonto      = barverkauf * skontoProzent / (100 - skontoProzent);
      double nettoverkauf        = barverkauf + verkaufsskonto;

      // Berechnungen Umsatzsteuer
      double umsatzsteuer        = nettoverkauf * ustProzent / 100;
      double bruttoverkauf       = nettoverkauf + umsatzsteuer;

      // Ausgabe
      System.out.println();
      System.out.println("Verkaufskalkulation");
      System.out.println("                            Euro");
      System.out.println("----------------------------------");

      System.out.printf("Selbstkostenpreis %16.2f%n",selbstkosten);
      System.out.printf("Gewinn %17d%% %8.2f%n", gewinnProzent, gewinn);
      System.out.println("----------------------------------");

      System.out.printf("Barverkaufspreis %17.2f%n",barverkauf);
      System.out.printf("Verkaufsskonto %9d%% %8.2f%n", skontoProzent, verkaufsskonto);
      System.out.println("----------------------------------");

      System.out.printf("Nettoverkaufspreis %15.2f%n",nettoverkauf);
      System.out.printf("Umsatzsteuer %11d%% %8.2f%n", ustProzent, umsatzsteuer);
      System.out.println("----------------------------------");

      System.out.printf("Bruttoverkaufspreis %14.2f%n", bruttoverkauf);



      










   }
}