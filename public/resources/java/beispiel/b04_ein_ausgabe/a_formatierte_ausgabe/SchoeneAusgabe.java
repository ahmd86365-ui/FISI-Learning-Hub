// b04_ein_ausgabe
// a_formatierte_ausgabe

public class SchoeneAusgabe
{
   public static void main(String[] args)
   {
      // Unformatierte Ausgabe:
      System.out.println(2.345 + " Euro, Rabatt: " + 5 + "%");

      // Formatierte Ausgabe:
      System.out.printf("%5.2f Euro, Rabatt: %1d%%", 2.345, 5);

      // Aufbau der Parameter von printf:
      // Erst ein String mit Text und Formatangaben,
      // dann durch Komma getrennte Zahlen oder Variablen.

      // %   leitet eine Formatangabe ein.
      // 5.2 bedeutet 5 Zeichen GESAMT-Breite und
      //              2 Stellen nach dem Komma.
      // f   bedeutet Fliesskommazahl, Ende der Formatangabe.
      // 1   vor dem d bedeutet es 1 Zeichen gesamtbreite.
      // d   bedeutet ganze Dezimalzahl, Ende der Formatangabe.
      // %%  bedeutet ausgabe eines Prozentzeichens.













   }
}