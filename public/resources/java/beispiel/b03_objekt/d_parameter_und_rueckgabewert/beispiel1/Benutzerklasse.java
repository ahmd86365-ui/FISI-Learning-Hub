// b03_objekt
// d_parameter_und_rueckgabewert
// beispiel1

public class Benutzerklasse
{
   public static void main(String[] args)
   {
      // Deklration einer Variablen vom Typ Taschenrechner

      Taschenrechner  meinRechner;
      // Ein Taschenrechner Objekt wird mit new erzeugt
      // und der Variablen meinRechner zugewiesen:

      meinRechner = new Taschenrechner();

      int x = 5;    // Deklration uund initialsierung einer 
                    // Variblaen vom primitiven Typ int.
      int y = 13;   // ebenso.
      int z = 17;   // ebenso.
 
      int q1, q2, q3;

      // Der Opration quadriere wir der AKTUALPARAMETER x 
      // uebergeben.
      // Der RUECKGABEWERT wird der Varibalen q1 zugewiesen.
      // Der Aufruf der Opration erfolgt mit der Punktnotation
      // objekt.opration(parameter):

     

      q1 = meinRechner.quadriere(x);
      System.out.println(q1);


      // Nun wird der opration quadriere der 
      // AKTUAKPARAMETER y uebergeben.
      // Die gleiche Opration wie eben wird jetzt also mit
      // einen anderen Parameter aufgerufen.
      // Der Rueckgabe wird der Variablen q2 zugewiesen.


      q2 =meinRechner.quadriere(y);
      System.out.println(q2);


      q3= meinRechner.quadriere(z);
      System.out.println(q3);


   }
}