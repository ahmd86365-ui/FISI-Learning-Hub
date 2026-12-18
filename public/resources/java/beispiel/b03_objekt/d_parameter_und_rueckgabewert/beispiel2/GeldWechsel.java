// b03_objekt
// d_parameter_rueckgabewert
// beispiel2

public class GeldWechsel
{
   public static void main(String[] args) 
   {
      Bank deutscheBank;
      double dollarbetrag;
      double pfundbetrag;
      double yenbetrag;

      deutscheBank = new Bank();

      // Die folgende Opration erhaelten einen Parameter
      // UND liefern einen Rueckgabewert.
      // Der Rueckgabe von einer pasenden Variablen entgegen
      // genomen werden.

      dollarbetrag = deutscheBank.wechselInDollar(100);
      System.out.println(dollarbetrag + " $");

      pfundbetrag = deutscheBank.wechselInPfund(100);
      System.out.println(pfundbetrag + " \u00A3");

      yenbetrag = deutscheBank.wechselInYen(100);
      System.out.println(yenbetrag + " \u00A5");

      
   }
}