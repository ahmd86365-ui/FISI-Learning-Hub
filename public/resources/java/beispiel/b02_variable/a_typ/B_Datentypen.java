// b02_variable
// a_typ



public class B_Datentypen
{
   public static void main(String[] args)
   {
      // Die wichtigsten Datentypen sind: 
      // 
      // int       ganze Zahl, signiert, 4 Byte, wertbereich
      //           ca. -2 Milliarden bis ca. +2 Milliarden.

      // long      ganze Zahl, signiert, 8 Byte.

      // float    "Kommazahl" (aber mit Dezimalpunkt), 4 Byte
      //           Genauigkeit: 8 Stellen dezimal.

      // double   "Kommazahl" (aber mit Dezimalpunkt), 8 Byte
      //          Genauigkeit 16 Stellen.

      // boolean   logische Typ (true, falsch).

      // char      Zeichentyp, 
      //           repraesentiert ein Unicode-Zeichen,
      //           intern ene ganze Zahl, nicht signiert,
      //           2 Byte, Zahlenberich 0 bis  65535.
      //
      // String    Referenztyp, Zeichenkette (Text).
  

      String   artikelbezeichnung   = "Beamer";
      long     artikelNr            = 9876543210L;      // L=long
      double   listenpreis          = 389.95;
      float    rabattsatz           = 2.5F;             // F=float
      int      lagerbestand         = 120;
      boolean  exporterlaubnis      = true;
      char     lagerkategorie       = 'A';
      char     artikelgruppe        = 70;
   // char     serienNr             = 65536;            // Geht nicht
     
     
      // Ein Wert, der im Programmcode expliziert angegeben wird,
      // (z.B. die int-Zahl 120 oder der String "Beamer" oder 
      // der Wahrheotsewert true), wird als LITERAL bezeichnet.



     // Jedes Literal hat automatisch eine Standardtyp.
     // Ganze Zahlen haben den Typ int.
     // "Kommazahlen" haben den Typ double.
    
     

      System.out.println(artikelbezeichnung); 
      System.out.println(artikelNr);
      System.out.println(listenpreis );
      System.out.println(rabattsatz);
      System.out.println(lagerbestand );
      System.out.println(exporterlaubnis);
      System.out.println(lagerkategorie);
      System.out.println(artikelgruppe);
      
      


   }
}