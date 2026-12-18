// b02_variable
// a_typ

public class A_Variable
{
   public static void main(String[] args)
   {
      // Eine Variable ist ein "Behaelter".
      // Eine Variable hat einen Typ und eine Bezeichnung.
      // Der Inhalt des "Behealters" kann sich aendern.
      // Anders ausgedrueckt: Der WERT der Varibale kann
      // sich aendern.

      // Typ und Bezeichnung koennen sich NICHT aendern
      // Typ und Bezeichnung werden bei der DEKLARTION 
      // festgelegt.

      // Die Bezeichnung muss mit einem Buchstaben oder 
      // einem Unterstrich _ beginnen und darf danach
      // auch Ziffern enthalten.

      // Varibalen-Bezeichnungen sollen immer mit einem
      // Kleinbuchstaben beginnen und dann in der 
      // "kamelHoeckerSchreibweise" fortgesetzt werden.



      int gehalt;     // DEKLARATION der Varibalen gehalt
                      // mit dem Typ int.
                      // int bedeutet ganzen Zahl (interger).

                      
      gehalt = 2000;  // ZUWEISUNG einer Zahl an die Varibale.
                      // (Immer von rechts nach links) 
                      // Die erste Zuweisung bezeichnet man
                      // als INITIALISIERUNG.



      System.out.println("gehalt"); // Ausgabe eines Strings

      System.out.println( gehalt ); // Ausgabe des WERTS der
                                    // Variable gehalt.  
      
      gehalt = 1200;                // Zweite Zuweisung.
      
      System.out.println( gehalt ); // Ausgabe des neuen WERTS
                                    // der Variablen gehalt.
                                    
      int praemie = 300;            // Deklaration und 
                                    // Initialisierung duerfen
                                    // auch in einer Zeile 
                                    // erfolgen.
   } 
}