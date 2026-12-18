// b01_einstieg

public class E_Textausgabe
{
   public static void main(String[] args)
   {
      System.out.println("Dies ist ein String");

       // Der Backslash in einem String ist ein Steuerzeichen
       // (escape character).
       // Es wird IMMER mit einem zweiten Zeichen kombiniert.
      
       System.out.println("Das \" ist ein Anfuehrungszeichen");
       System.out.println("Das \\ ist ein Backslash");
       System.out.println("Das \t ist ein Tabulatorsprung");
       System.out.println("Das \n ist ein Zeilenwechseln");


      // Ein Backslash mit u und eineer vierstelligen Zahl steht 
      // fuer ein Unicode-Zeichen
      // Die Zahl wird als hex-Zahl interpretiert.
      
      System.out.println("Das \u0041 ist ein grosses A");
      System.out.println("Das \u0042 ist ein grosses B");
      System.out.println("Das \u20AC ist ein Fragezeichen");

     
   }
}