// b03_objekt
// auf3.04


public class FeierabendRechner {

    public static void main(String[] args) {

        // Objekt der Klasse Uhr erstellen
        Uhr meineUhr = new Uhr();

        // Aktuelle Stunde und Minute abfragen
        int stunde = meineUhr.gibUhrzeitStunde();
        int minute = meineUhr.gibUhrzeitMinute();

        // Aktuelle Uhrzeit ausgeben
        System.out.println(stunde + ":" + minute + " Uhr");

        // Feierabendzeit ausgeben
        System.out.println("Feierabend um 16
        :45 Uhr");

    }
}
+