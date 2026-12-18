// b05_kontrollstruktur
// a_block

public class Block
{
    // Eine Variale gilt in dem Block, in denm sie oder fier 
    // den sie dekalriert  wurde. (Eine Variable kann auch im Kopf
    // eines Blocks fuer diesen block deklariert werden)

    
   
   public static void main(String[] args)
   {
      {
         int i = 42;
         System.out.println(i); // Geht
      }
      
   // System.out.println(i); // Geht nicht. Das i ist hier
                             // ausserhalb des Blocks, in
                             // dem es deklariert wurde.
      
      int j = 43;
      
      {
         System.out.println(j); // Geht ! 
                                // Ist in einem "Unterblock"
                                // 
      }
   }
}