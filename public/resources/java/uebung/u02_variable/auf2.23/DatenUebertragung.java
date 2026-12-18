

// u02_variable
// auf2.23

public class DatenUebertragung
{
    public static void main(String[] args)
    {
        // Deklaration der Variablen
        double datenmengeMiB;
        double datenmengeByte;
        double datenmengeBit;
        double datenrateMbit;
        double datenrateBit;
        double dauerSekunden;

        long gesamtSekunden;
        long minuten;
        long sekunden;

        // Initialisierung
        datenmengeMiB = 239.4;
        datenrateMbit = 25;


        // Berechnung
        datenmengeByte = datenmengeMiB * 1024 * 1024;
        datenmengeBit = datenmengeByte * 8;
        datenrateBit = datenrateMbit * 1000000;
        dauerSekunden = datenmengeBit / datenrateBit;
        gesamtSekunden = (long) Math.ceil(dauerSekunden);

        // Minuten und Sekunden
        minuten = gesamtSekunden / 60;
        sekunden = gesamtSekunden % 60;

        // Ausgabe
        System.out.println("Datenmenge: " + datenmengeMiB + " MiB");
        System.out.println("Datenrate: " + datenrateMbit + " Mbit/s");
        System.out.println("Dauer: " + minuten + " Minuten und " + sekunden + " Sekunden");
    }
}