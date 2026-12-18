// b03_objekt
// g_objekt_als_rueckgabewert

public class Kiosk
{
   public static void main(String[] args)
   {
      ZigarettenAutomat automat = new ZigarettenAutomat();
      
      Zigaretten packung1;                           // Eine Variable vom Typ
                                                     // Zigaretten wird deklariert

      Zigaretten packung2;      
   
      // An dem Automaten-objekt wird miot Punktnotation die Opration 
      // gibZigaretten() aufgerufen.
      // Die gewuenschte Marke wird als Parameter vom Typ String an die
      // Opration uebergeben.
      // Diese liefert als Rueckgabewert ein Objekt vom Typ Tigaretten.
      // Dieses Objekt wird der Variblen packung1 zugewiesen.
      
      packung1 = automat.gibZigaretten("Davidoff Classic");

      // Das vom Automaten gelieferte Zigaretten-Objekt wird nin vom 
      // Programm weiter benutzt:
      
      System.out.println(packung1.getMarke()); 
      System.out.println(packung1.getMgNikotin() + " mg Nikotin"); 
      System.out.println(packung1.getMgTeer()    + " mg Teer"   ); 
      System.out.println(); 
      
      // Der Automat soll ein weiters Zigaretten -Objekt liefern:




      packung2 = automat.gibZigaretten("Lord Extra");

      System.out.println(packung2.getMarke()); 
      System.out.println(packung2.getMgNikotin() + " mg Nikotin"); 
      System.out.println(packung2.getMgTeer()    + " mg Teer"   ); 
      System.out.println();




   }
}