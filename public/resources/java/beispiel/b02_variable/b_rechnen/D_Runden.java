// n02_variable
// b_rechnen 

public class D_Runden
{
   public static void main(String[] args)
   {
      System.out.println();
      System.out.println(           19/5   );  // abschneiden
      System.out.println(           19/5.0 );  // keine Rundung, double
      System.out.println();
      System.out.println();
      System.out.println();
      System.out.println();

      // --------------------- Beispiel (1) ------------------- //
      
      System.out.println(            3.8   );
      System.out.println();
      System.out.println(Math.round( 3.8  ));  // runden auf long
      System.out.println(Math.floor( 3.8  ));  // abrunden, double
      System.out.println(Math.ceil ( 3.8  ));  // aufrunden, double
      System.out.println();

      // --------------------- Beispiel (2) ------------------- //
      
      System.out.println(            3.2   );
      System.out.println();
      System.out.println(Math.round( 3.2  ));  // runden auf long
      System.out.println(Math.floor( 3.2  ));  // abrunden, double
      System.out.println(Math.ceil ( 3.2  ));  // aufrunden, double

      





   }
}