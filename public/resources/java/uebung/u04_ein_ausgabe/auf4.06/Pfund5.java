// u04_ein_ausgabe
// auf4.06


import java.io.*;

public class Pfund5 {

    public static void main(String[] args) throws IOException {

        // Eingabe
        InputStreamReader input = new InputStreamReader(System.in);
        BufferedReader tastatur = new BufferedReader(input);

        System.out.print("Bitte den Euro-Betrag eingeben:");
        int euroBetrag = Integer.parseInt(tastatur.readLine());

        System.out.println();
        System.out.print("Bitte die Gebuehr eingeben.");
        System.out.println("Eingabeform: \"Gebuehr xx Euro\"");
        System.out.println();

        String gebuehrText = tastatur.readLine();


        // Parsen der Gebuehr
        int gebuehr = Integer.parseInt(gebuehrText.substring(8, 10));

        System.out.println();

        // Berechnung
        double pfundKurs = 0.7583;
        double pfundBetrag = euroBetrag * pfundKurs;
        double einzahlungsbetrag = euroBetrag + gebuehr;


        // Ausgabe
        System.out.printf("Euro-Betrag:  %.2f Euro\n", (double) euroBetrag);
        System.out.printf("Pfund-Betrag: %1.2f Pfund\n", pfundBetrag);
        System.out.printf("Gebuehr:      %.2f Euro\n", (double) gebuehr);
        System.out.printf("Einzahlen:    %.2f Euro\n", einzahlungsbetrag);

    }
}