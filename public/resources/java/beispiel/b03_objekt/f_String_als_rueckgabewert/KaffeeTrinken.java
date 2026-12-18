
// b03_objekt
// f_String_als_rueckgabewert

public class KaffeeTrinken
{
   public static void main(String[] args)
   {
      KaffeeAutomat automat = new KaffeeAutomat();
      String      getraenk;

      getraenk =  automat.gibGetraenkNr(3);
      System.out.println("Ich trinke " + getraenk);

      getraenk =  automat.gibGetraenkNr(4);
      System.out.println("Ich trinke " + getraenk);

      getraenk =  automat.gibGetraenkNr(2);
      System.out.println("Ich trinke " + getraenk);


   }
}