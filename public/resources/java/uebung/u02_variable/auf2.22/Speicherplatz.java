// u02_variable
// auf2.22

public class Speicherplatz
{
    public static void main(String[] args)
    {
        // Deklaration der Variablen

        int anzahlBilder;
        double bildBreiteCm;
        double bildHoeheCm;
        int aufloesungDpi;
        double cmProInch;
        int farbtiefeByte;

        double bildBreiteInch;
        double bildHoeheInch;

        int pixelBreite;
        int pixelHoehe;

        long pixelProBild;
        long pixelGesamt;

        long speicherByte;
        double speicherMiB;
        double speicherMiBAufgerundet;


        // Initialisierung der Variablen

        anzahlBilder = 30;
        bildBreiteCm = 10;
        bildHoeheCm = 20;
        aufloesungDpi = 300;
        cmProInch = 2.54;
        farbtiefeByte = 3;


        // Umrechnung von cm in inch

        bildBreiteInch = bildBreiteCm / cmProInch;
        bildHoeheInch = bildHoeheCm / cmProInch;


        // Berechnung der Pixel

        pixelBreite = (int) Math.ceil(bildBreiteInch * aufloesungDpi);
        pixelHoehe = (int) Math.ceil(bildHoeheInch * aufloesungDpi);


        // Pixel pro Bild

        pixelProBild = (long) pixelBreite * pixelHoehe;


        // Pixel für alle Bilder

        pixelGesamt = pixelProBild * anzahlBilder;


        // Speicherplatz in Byte

        speicherByte = pixelGesamt * farbtiefeByte;


        // Umrechnung in MiB

        speicherMiB = speicherByte / (1024.0 * 1024.0);


        // Aufrunden

        speicherMiBAufgerundet = Math.ceil(speicherMiB);


        // Ausgabe

        System.out.println();
        System.out.println("Speicherplatz:");
        System.out.println();
        System.out.println("Anzahl Bilder: " + anzahlBilder);
        System.out.println("Pixel Breite: " + pixelBreite);
        System.out.println("Pixel Hoehe: " + pixelHoehe);
        System.out.println("Pixel pro Bild: " + pixelProBild);
        System.out.println("Pixel gesamt: " + pixelGesamt);
        System.out.println("Speicherplatz Byte: " + speicherByte);
        System.out.println("Speicherplatz MiB: " + speicherMiBAufgerundet + " MiB");
    }
}