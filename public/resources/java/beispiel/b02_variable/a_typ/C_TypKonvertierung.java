// b02_Variable
// a_typ



public class C_TypKonvertierung
{
   public static void main(String[] args)
   {
       long   weinFlasche;
       int    weinGlas;
      
       weinFlasche = 1000L;
       weinGlas    = 100;
        
     // weinGlas    = weinFlasche;         // geht nicht.
     
     // Fehler: Inkompatible Typen
     // 8 Byte einer long passen nicht in 4 Byte einer int.
    
     weinFlasche = weinGlas;               // Geht

     // 4 Byte einer int passen in 8 Byte einer long.

     weinFlasche = 200;                    // Geht

    // Hier erfolgt eine automatische Typkonvertierung
    // von int nach long.


    double weinFass = weinFlasche;          // Geht
    // weinFlasche = weinFass;              // Geht nicht

    System.out.println(Double.MAX_VALUE);
    System.out.println(Long.MAX_VALUE);
    
    weinFlasche = 9223372036854775807L;     // Das ist die groesste long
    weinFlasche = weinFlasche;              // ..... die passr in double
    System.out.println(weinFass);           // Aber die letzten 3 Stellen
                                            // gehen verloren.



    // int passt in long. long passt in double.
    // Die umgekehret Reihenfolge lehnt der Compiler ab.

  }                                 
}