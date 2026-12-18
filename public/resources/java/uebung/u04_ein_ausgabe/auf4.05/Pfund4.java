// u04_ein_audgabe
// auf4.05


import java.io.*;

public class Pfund4 {

    public static void main(String[] args) throws Exception 
    {

        InputStreamReader eingabeleser = new InputStreamReader(System.in);
        BufferedReader puf = new BufferedReader(eingabeleser);

        System.out.print("Bitte den Euro-Betrag eingeben: ");
        int euroBetrag = Integer.parseInt(puf.readLine());

        System.out.print("Bitte Gebuehr in Prozent eingeben: ");
        double gebuehrProzent = Integer.parseInt(puf.readLine());
 

        // Berechnungen
        double pfundKurs         = 0.7583;
        double gebuehr           = euroBetrag * gebuehrProzent / 100.0;
        double pfundBetrag       = euroBetrag * pfundKurs;
        double euroBetragAusgabe = euroBetrag;



        // Ausgabe
        System.out.printf("Euro-Betrag: %10.2f Euro\n", euroBetragAusgabe);
        System.out.printf("pfundBetrag: %10.2f Pfund\n", pfundBetrag);
        System.out.printf("Gebuehr: %14.2f Euro\n", gebuehr);


    }
}
