// b03_objekt
// c_rueckgabewert

public class Geometrie
{
    public static void main(String[] args)
    {

        // Im Folgenden werden frei aktionen i n einer Zeile
        // durchgefuert.

        // 1. Eine Variable mit der Bezeichnung konstanten und 
        // mit dem Typ Konstanten (Referenztyp) wird deklariert.
        // Die entsprechende Klasse Konstanten steht im gleich
        // Ordner zu Verfuegung.
         
        // 2. Ein Objekt der Klassen Konstanten wird mit dem kommando
        // "new Konstanten()" erzeugt.

        // 3. Das soeben erzeigte Objekt word mit dem komando
        // "konstanten" miit "=" zugewiesen.
        // Diese Varibale referenziert dann das Objekt.



        Konstanten konstanten = new Konstanten(); 
        
        double pi = konstanten.kreiszahl();
        
        // Laut Domkomintataion liefert die Opertation kreiszahl()
        // der Klasse Konstanten einen double-Wert als RUECKGABEWER
        // Wenn dieser Wert im Programm benutzt werden soll, muss
        // er LINKS von der Punktnotation einer passenden
        // Variablen zugewieden werden. Die Varriable pi passt.
        
        
        
        double radius = 4;
        double umfang = 2 * radius * pi;
        double fleache = pi * radius * radius;

        System.out.println();
        System.out.println("kreis:");
        System.out.println("Radius = " + radius);
        System.out.println("Umfang = " + umfang);
        System.out.println("Fleache = " + fleache);
        System.out.println("Diagonale  = " + diagonale);

    
        int seitenlaenge = 5;
        double wurzelAus2 = konstanten.wurzelAusZwei();
        double diagonale = seitenlaenge * wurzelAus2;


        System.out.println();
        System.out.println("Quadrat:");
        System.out.println("Seitenlaenge =  " + seitenlaenge);
        System.out.println("Diagonale = " + diagonale);



  






        






    }
}