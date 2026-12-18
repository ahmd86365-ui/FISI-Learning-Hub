// u04_ein_ausgabe
// auf4.07

import java.io.*;

public class Kalkulation3 {

    public static void main(String[] args) {

        // Eingabewerte

        double listeneinkaufspreis = 284.44;

        double einkaufsrabattProzent = 8;
        double einkaufsskontoProzent = 2;
        double bezugskostenProzent = 25;
        double handlungskostenProzent = 18;
        double gewinnProzent = 15;
        double verkaufsskontoProzent = 2;
        double vertreterprovisionProzent = 11;
        double verkaufsrabattProzent = 15;
        double umsatzsteuerProzent = 19;


        // Einkaufskalkulation

        double einkaufsrabatt =
                Math.round(listeneinkaufspreis *
                einkaufsrabattProzent) / 100.0;

        double zieleinkaufspreis =
                listeneinkaufspreis - einkaufsrabatt;

        double einkaufsskonto =
                Math.round(zieleinkaufspreis *
                einkaufsskontoProzent) / 100.0;

        double bareinkaufspreis =
                zieleinkaufspreis - einkaufsskonto;

        double bezugskosten =
                Math.round(bareinkaufspreis *
                bezugskostenProzent) / 100.0;

        double einstandspreis =
                bareinkaufspreis + bezugskosten;


        // Selbstkostenkalkulation

        double handlungskosten =
                Math.round(einstandspreis *
                handlungskostenProzent) / 100.0;

        double selbstkostenpreis =
                einstandspreis + handlungskosten;

        double gewinn =
                Math.round(selbstkostenpreis *
                gewinnProzent) / 100.0;

        double barverkaufspreis =
                selbstkostenpreis + gewinn;


        // Verkaufskalkulation

        double zielverkaufspreis =
                Math.round(barverkaufspreis * 10000 /
                (100 - verkaufsskontoProzent -
                vertreterprovisionProzent)) / 100.0;

        double verkaufsskonto =
                Math.round(zielverkaufspreis *
                verkaufsskontoProzent) / 100.0;

        double vertreterprovision =
                Math.round(zielverkaufspreis *
                vertreterprovisionProzent) / 100.0;

        double listenverkaufspreis =
                Math.round(zielverkaufspreis * 10000 /
                (100 - verkaufsrabattProzent)) / 100.0;

        double verkaufsrabatt =
                Math.round(listenverkaufspreis *
                verkaufsrabattProzent) / 100.0;

        double umsatzsteuer =
                Math.round(listenverkaufspreis *
                umsatzsteuerProzent) / 100.0;

        double bruttoverkaufspreis =
                listenverkaufspreis + umsatzsteuer;


        // Ausgabe

        System.out.println("Warenhandelskalkulation");
        System.out.println("----------------------------------------");

        System.out.printf("Listeneinkaufspreis: %.2f Euro\n",
                listeneinkaufspreis);

        System.out.printf("Einkaufsrabatt (8%%): %.2f Euro\n",
                einkaufsrabatt);

        System.out.println("----------------------------------------");

        System.out.printf("Zieleinkaufspreis: %.2f Euro\n",
                zieleinkaufspreis);

        System.out.printf("Einkaufsskonto (2%%): %.2f Euro\n",
                einkaufsskonto);

        System.out.println("----------------------------------------");

        System.out.printf("Bareinkaufspreis: %.2f Euro\n",
                bareinkaufspreis);

        System.out.printf("Bezugskosten (25%%): %.2f Euro\n",
                bezugskosten);

        System.out.println("----------------------------------------");

        System.out.printf("Einstandspreis: %.2f Euro\n",
                einstandspreis);

        System.out.printf("Handlungskosten (18%%): %.2f Euro\n",
                handlungskosten);

        System.out.println("----------------------------------------");

        System.out.printf("Selbstkostenpreis: %.2f Euro\n",
                selbstkostenpreis);

        System.out.printf("Gewinn (15%%): %.2f Euro\n",
                gewinn);

        System.out.println("----------------------------------------");

        System.out.printf("Barverkaufspreis: %.2f Euro\n",
                barverkaufspreis);

        System.out.printf("Verkaufsskonto (2%%): %.2f Euro\n",
                verkaufsskonto);

        System.out.printf("Vertreterprovision (11%%): %.2f Euro\n",
                vertreterprovision);

        System.out.println("----------------------------------------");

        System.out.printf("Zielverkaufspreis: %.2f Euro\n",
                zielverkaufspreis);

        System.out.printf("Verkaufsrabatt (15%%): %.2f Euro\n",
                verkaufsrabatt);

        System.out.println("----------------------------------------");

        System.out.printf("Listenverkaufspreis: %.2f Euro\n",
                listenverkaufspreis);

        System.out.printf("Umsatzsteuer (19%%): %.2f Euro\n",
                umsatzsteuer);

        System.out.println("----------------------------------------");

        System.out.printf("Bruttoverkaufspreis: %.2f Euro\n",
                bruttoverkaufspreis);
    }
}