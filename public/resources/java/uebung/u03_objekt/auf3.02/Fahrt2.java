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
public class Fahrt2
{
   public static void main (String[] args)
   {
      new Stadt1("Entenhausen");// Erzeugung des Stadt-
                                // Objekts. Wie das im
                                // Einzelnen funktioniert,
                                // wird vorerst noch nicht
                                // erklaert.
      
      // Ab hier muss man den Code verstehen.
      
      Fahrzeug auto1;
      auto1 = new Fahrzeug();
      auto1.setFarbe(Farbe.rot);
      
      auto1.einsVor();
      auto1.nachRechts();  
      auto1.einsVor();

      auto2.einsVor();
      auto2.einsVor();
      auto2.einsVor();

      auto1.einsVor();
      auto1.einsVor();
      auto1.nachLinks();
      auto1.einsVor();
      auto1.einsVor();
      auto1.einsVor();
               
      Fahrzeug auto2;
      auto2 = new Fahrzeug();
      auto2.setFarbe(Farbe.gelb);





       

      Fahrzeug auto3;
      auto3 = new Fahrzeug();
      auto3.setFarbe(Farbe.blau);

      auto3.einsVor();
      auto3.nachLinks();  
      auto3.einsVor();
      auto3.einsVor();




      











      
      
   }
}