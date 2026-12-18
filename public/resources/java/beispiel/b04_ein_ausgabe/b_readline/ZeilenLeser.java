// b04_ein_ausgabe
// b_readline


import java.io.*;    // Pfad zum Package java.io.
                     // * bedeutet. dass ALLE Klassen gefunden/importiert
                     // werden, die im Package enthalten sind.


public class ZeilenLeser
{

       // "throws Exception" bedeutet, dass Fehler (Exception =
       // Ausnahmen), die eventuell bei einem Zugriff auf die 
       // Perpihereie (Tastatur) entstehen, nicht durch das Programm
       // abgefangen werden (catch).
       // Stattdessen soll bei einen entsprechenden Fehler das 
       // Programm abgebrochen und die zugehoerige Fehlermeldung in
       // der Konsole ausgeworfen werden (throw).

   

   public static void main(String[] args) throws Exception
   {
      InputStreamReader eingabeLeser;  // Deklaration der
                                       // Variablen eingabeLeser.

      BufferedReader pufferLeser;      // Deklaration der 
                                       // Variablen pufferLeser


      String text;                     // Deklaration der 
                                       // Variablen text.

     eingabeLeser = new InputStreamReader(System.in);
     pufferLeser  = new BufferedReader(eingabeLeser);

                                       // Der inputStreamReader benutzt Oprationen, die der 
                                       // InputStream System.in fuer den Zugriff auf das
                                       // Betriebsystem zur Verfuegung stellt.
                                       // Der BufferReader benutzt Oprartionen, die
                                       // der InputStreamReader zur Verfuegung stellt.


     System.out.println("Bitte einen Text eingeben:");

     text = pufferLeser.readLine();


                                       // Die Opration readLine (); liest eine Zeile aus der 
                                       // Konsole ( Eingabeaufforderung ) ein.
                                       // Den Text dieser Zeile gibt sie als Rueckgabewert in 
                                       // Form eines String an das programm zurueck.
                                       // Dieser String wird von der Variablen text entgegengenommen


     System.out.println();
     System.out.println("Eingegeben wurde soeben:");
     System.out.println(text);
     


      



   }
}
