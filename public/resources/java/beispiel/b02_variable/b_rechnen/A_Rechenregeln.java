// b02_variable
// b_rechnen


public class A_Rechenregeln
{
   public static void main(String[] args) 
   {

      // Ausdruck, expression: 5 + 3 * 2
      // Anweisung. startement: int a = 5 + 3 * 2
      

      // Punktrechnung ( * / ) vor Strichrechnung ( + - )
      int a = 5 + 3 * 2;
      System.out.println(a); // 11

      int b = (5 + 3) * 2;   // Klammer vor allem
      System.out.println(b); // 16
      
      int c = 8 - 6 / 2;
      System.out.println(c); // 5
 
      // Ein Ausdruck wied von links nach rechts
      // ausgewertet ("Linksassozialivitaet")
      int d = 8 / 4 / 2;
      System.out.println(d);


      int preis = 300;
      int mwst = preis * 19 / 100;    //mehrwertsteuer
      System.out.println(mwst);       // 57


       // Der Type eines Ausdrucks ist immer gleich dem 
       // groessten Typ, der in dem Ausdruck vorkommt.
       
        

       //    mwst = preis * 0.19;  // Geht nicht
       double steuer = preis * 0.19; // Geht.
       System.out.println(steuer);

      

     
   }
}