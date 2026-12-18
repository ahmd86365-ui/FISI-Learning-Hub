// b02_variable
// b_rechnen
// B_StringVerkettung


public class B_StringVerkettung
{ 
   public static void main(String[] args)
   {
      // Mit dem plus Zeichen + koennen zwei Strings verkettet werden
      // Das Ergebnis ist EIN String.

      String vorname = "Wolfgang";
      String nachname = "Schindler";
      String name = vorname + nachname;

      System.out.println(name);
      System.out.println();               // Leerer println kann benutzt 
                                          // weden um einen Zeile auszugeben
                                         
      
      // Die wirkung des Pluszeichens ist kontextabhaengig.
      // Wenn links und rechts vom plus Zahlen stehen, wird gerechnet.

      System.out.println(400 + 76);       // Hier wird gerechnet.
      System.out.println(); 
      

      // Wenn links oder rechts von Pluszeichen mindestens ein String steht,
      // wird verkettet. Das Ergebnis ist EIN String

      System.out.println(7 + " Zwerge");   // Hier wird verkettet.
      System.out.println();


      // in de rRegel wird eine Variable einem String verkettet:
      
      int gehalt = 200;
      System.out.println(gehalt + " Euro");
      System.out.println();


      // Grundsaezlich SOLL in der Ausgabe NICHT gerechnet werden.
      // Aber es geht.
      // Wenn in einem Ausdruck sowohl gerechent als auch verkettet wird,
      // kann es zu unerwuenschten Ergebnissen kommen:

      System.out.println(400 + 76 + " Euro");     // Hier wird rest gerechnet
                                                  // und dann verkettet
      
      System.out.println();
      System.out.println("Preis: " + 400 + 76 + " Euro");  
      
                                                  // Hier wird erst verkettet
                                                  // und dann NOCH EINMAL
                                                  // verkettet und dann NOCH
                                                  // EINMAL verkettet!
      




   }
}
