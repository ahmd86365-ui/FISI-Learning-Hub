import java.io.*;

public class Kalkulation2 {

    public static void main(String[] args) {

        // Eingabewerte
        double listeneinkaufspreis = 284.44;
        int einkaufsrabattProzent = 8;
        int einkaufsskontoProzent = 2;
        int bezugskostenProzent = 25;
        int handlungskostenProzent = 18;
        int gewinnProzent = 15;
        int verkaufsskontoProzent = 2;
        int vertreterprovisionProzent = 11;
        int verkaufsrabattProzent = 15;
        int umsatzsteuerProzent = 19;


        // Einkaufskalkulation
        double einkaufsrabatt    = listeneinkaufspreis * einkaufsrabattProzent / 100;
        double zieleinkaufspreis = listeneinkaufspreis - einkaufsrabatt;
        double einkaufsskonto    = zieleinkaufspreis * einkaufsskontoProzent / 100;
        double bareinkaufspreis  = zieleinkaufspreis - einkaufsskonto;
        double bezugskosten      = bareinkaufspreis * bezugskostenProzent / 100;
        double einstandspreis    = bareinkaufspreis + bezugskosten;


        // Selbstkostenkalkulation
        double handlungskosten   = einstandspreis * handlungskostenProzent / 100;
        double selbstkostenpreis = einstandspreis + handlungskosten;
        double gewinn            = selbstkostenpreis * gewinnProzent / 100;
        double barverkaufspreis  = selbstkostenpreis + gewinn;


        // Verkaufskalkulation
        double zielverkaufspreis   = barverkaufspreis * 100 / (100 - verkaufsskontoProzent - vertreterprovisionProzent);
        double verkaufsskonto      = zielverkaufspreis * verkaufsskontoProzent / 100;
        double vertreterprovision  = zielverkaufspreis * vertreterprovisionProzent / 100;
        double listenverkaufspreis = zielverkaufspreis * 100 / (100 - verkaufsrabattProzent);
        double verkaufsrabatt      = listenverkaufspreis * verkaufsrabattProzent / 100;
        double umsatzsteuer        = listenverkaufspreis * umsatzsteuerProzent / 100;
        double bruttoverkaufspreis = listenverkaufspreis + umsatzsteuer;


        // Ausgabe
        System.out.println("Warenhandelskalkulation");
        System.out.println("----------------------------------------");
        System.out.printf("Listeneinkaufspreis %20.2f \n", listeneinkaufspreis);
        System.out.printf("Einkaufsrabatt %10d%% %13.2f \n" , einkaufsrabattProzent , einkaufsrabatt);
        System.out.println("----------------------------------------");
        System.out.printf("Zieleinkaufspreis %22.2f \n", zieleinkaufspreis);
        System.out.printf("Einkaufsskonto %10d%% %13.2f \n", einkaufsskontoProzent, einkaufsskonto);
        System.out.println("----------------------------------------");
        System.out.printf("Bareinkaufspreis %23.2f \n", bareinkaufspreis);
        System.out.printf("Bezugskosten %12d%% %13.2f \n", bezugskostenProzent, bezugskosten);
        System.out.println("----------------------------------------");
        System.out.printf("Einstandspreis  %24.2f \n", einstandspreis);
        System.out.printf("Handlungskosten %9d%% %13.2f \n",handlungskostenProzent, handlungskosten);
        System.out.println("----------------------------------------");
        System.out.printf("Selbstkostenpreis: %21.2f \n", selbstkostenpreis);
        System.out.printf("Gewinn %18d%% %13.2f \n",gewinnProzent, gewinn);
        System.out.println("----------------------------------------");
        System.out.printf("Barverkaufspreis: %22.2f \n", barverkaufspreis);
        System.out.printf("Verkaufsskonto %10d%% %13.2f \n", verkaufsskontoProzent, verkaufsskonto);
        System.out.printf("Vertreterprovision %6d%% %13.2f \n",vertreterprovisionProzent, vertreterprovision);
        System.out.println("----------------------------------------");
        System.out.printf("Zielverkaufspreis: %21.2f \n", zielverkaufspreis);
        System.out.printf("Verkaufsrabatt %10d%% %13.2f \n", verkaufsrabattProzent, verkaufsrabatt);
        System.out.println("----------------------------------------");
        System.out.printf("Listenverkaufspreis: %19.2f \n", listenverkaufspreis);
        System.out.printf("Umsatzsteuer %12d%% %13.2f \n", umsatzsteuerProzent, umsatzsteuer);
        System.out.println("----------------------------------------");
        System.out.printf("Bruttoverkaufspreis: %19.2f \n", bruttoverkaufspreis);
    }
}