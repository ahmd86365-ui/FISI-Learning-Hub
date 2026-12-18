// u03_objekt
// auf09

import java.awt.*;

/**
 * Einuebung der Punktnotation "objekt.operation(parameter)"
 * 
 * Ein Fahrzeug-Objekt wird mit den Operationen, die es zur
 * Verfuegung stellt, durch die Stadt bewegt.
 *
 * @author W. Schindler
 * @version 08.06.2014
 */
public class Fahrt1
{
   public static void main (String[] args)
   {
      new Stadt1("Entenhausen");// Erzeugung des Stadt-
                                // Objekts. Wie das im
                                // Einzelnen funktioniert,
                                // wird vorerst noch nicht
                                // erklaert.
      
      // Ab hier muss man den Code verstehen.
      
      Fahrzeug auto1;           // Deklaration einer Fahrzeug-
                                // Variablen.
      
      auto1 = new Fahrzeug();   // Erzeugung eines Fahrzeug-
                                // Objekts. Ein neues Fahrzeug
                                // erscheint immer auf dem mit
                                // "P" gekennzeichneten
                                // Parkplatz.
            
      auto1.setFarbe(Farbe.rot);// Das Auto bekommt eine Farbe.
      
      auto1.einsVor();          // Das Auto faehrt ein Stueck
                                // vor.
      
      // Nun soll das Fahrzeug nach rechts abbiegen und dann
      // den Rest der Strecke fahren.
      // Schreiben Sie die entsprechenden Anweisungen
      // in den folgenden Zeilen:


      auto1.nachRechts();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachLinks();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachLinks();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachLinks();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachRechts();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachRechts();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachRechts();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.nachRechts();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();



      
      
   }
}