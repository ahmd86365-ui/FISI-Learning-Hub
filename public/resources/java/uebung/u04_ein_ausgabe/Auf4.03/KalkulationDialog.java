// u04_ein_ausgabe
// auf4.03



import java.io.*;

public class KalkulationDialog {

    public static void main(String[] args) throws Exception 
    {

        InputStreamReader ein = new InputStreamReader(System.in);
        BufferedReader puf = new BufferedReader(ein);

        String     eingabe;
   
        double     selbstkosten;
        int        gewinnProzent;
        int        skontoProzent;
        int        ustProzent;

        double     gewinn;
        double     barverkaufspreis;
        double     skonto;
        double     nettoverkaufspreis;
        double     ust;
        double     bruttoverkaufspreis;
        double     verkaufsskonto;




        // Eingabe
        System.out.println();

        System.out.print("Selbstkostenpreis:         ");
        eingabe           = puf.readLine();
        selbstkosten = Double.parseDouble(eingabe);


        System.out.print("Gewinnspanne in %:         ");
        eingabe           = puf.readLine();
        gewinnProzent     = Integer.parseInt(eingabe  );

        System.out.print("Skonto in %:               ");
        eingabe           = puf.readLine();
        skontoProzent     = Integer.parseInt(eingabe  );

        System.out.print("Umsatzsteuer in %:         ");
        eingabe           = puf.readLine();
        skontoProzent     = Integer.parseInt(eingabe  );




        // Berechnungen
        gewinn              = selbstkosten * gewinnProzent / 100;
        barverkaufspreis    = selbstkosten + gewinn;

        // Berechnung Skonto
        skonto              = barverkaufspreis * skontoProzent / (100 - skontoProzent);
        nettoverkaufspreis  = barverkaufspreis + skonto;

        // USt Berechnungen
        verkaufsskonto      = nettoverkaufspreis - barverkaufspreis;
        ust                 = nettoverkaufspreis * ustProzent / 100;
        bruttoverkaufspreis = nettoverkaufspreis + ust;




        // Ausgabe
        System.out.println();
        



        System.out.println();
        System.out.println("Verkaufskalkulation");
        System.out.println();
        System.out.println("                         Euro");
        System.out.println("------------------------------------------");

        System.out.printf("Selbstkostenpreis %12.2f %n" , selbstkosten);
        System.out.printf("Gewinn 15d%% %8.2f %n", gewinnProzent , gewinn);

        System.out.println("------------------------------------------");

        System.out.printf("Barverkaufspreis %15.2f %n" , barverkaufspreis);
        System.out.printf("Verkaufsskonto %7d%% %8.2f %n" , skontoProzent , skonto);

        System.out.println("------------------------------------------");

        System.out.printf("Nettoverkaufspreis %13.2f %n" , nettoverkaufspreis);
        System.out.printf("Umsatzsteuer %9d%% %8.2f %n" , ustProzent , ust);

        System.out.println("------------------------------------------");

        System.out.printf("Bruttoverkaufspreis %12.2f" , bruttoverkaufspreis);

    }
}