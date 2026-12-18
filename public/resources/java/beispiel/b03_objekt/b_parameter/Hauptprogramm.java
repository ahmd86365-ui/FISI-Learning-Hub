
// b03_objekt
// b_parameter

public class Hauptprogramm
{
   public static void main(String[] args)
   {
      Wecker wecker1;           // Deklaration der Variablen wecker1.
      
      wecker1 = new Wecker();   // Erzeugen eines Wecker-Objekts.
      
      wecker1.zeigeUhrzeit();   // Benutzen des Objekts mit Punktnotation.
                                // Die Methode zeigeUhrzeit hat keinen Parameter.
      
      wecker1.gibSignalNach(6); // Die Methode gibSignalNach() erhaelt einen
                                // PARAMETER vom Typ int. Der Wert, der in den
                                // runden Klammern steht wird als AKTUAL-
                                // PARAMETER bezeichnet.
                                // Ein Parameter steuert den Ablauf der Methode.
                                // Hier wird ein expliziter Wert (Literal) als
                                // Parameter benutzt.
      
      wecker1.zeigeUhrzeit();
      
      int sekunden = 7;
      wecker1.gibSignalNach(sekunden); // Hier wird eine Variable als Parameter
                                       // benutzt.
      
      wecker1.zeigeUhrzeit();
   }
}