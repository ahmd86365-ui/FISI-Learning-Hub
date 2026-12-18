// b03_objekt
// a_operation_benutzen

public class Hauptprogramm
{
   public static void main(String[] args)
   {

Uhr uhr1;                // Eine Variable von Typ Uhr wird     
                         // deklariert.
                         // Voraussetzung dafuer ist, dass
                         // es eine Klasse Uhr gibt.
                         // Diese Variable kann dann ein 
                         // Objekt refernieren (beinhalten).
                         // F.h ueber diese Varibale kann 
                         // das Objekt angesprochen werden.


uhr1 = new Uhr();        // Ein Uhr-Objekt wird erzeugt.
                         // das Objekt befindet sich auf dem 
                         // heap (Haufen) im Arbeitsspeicher.
                         // Das frisch erzeugt Objekt wird 
                         // der Variable "uhr1" zugewiesen.



uhr1. zeigeUhrzeit();    // Das Uhr-Objekt kann nur mit 
                         // Punktnotation benutzt werden:
                         // objekt.operation()
                         // Die moeglichen Operationen (bzw.
                         // Methoden) koennen der entsprechenden
                         // javadoc-Datei entnommen werden.





     

    

                          
   }


}