// u02_variable
// auf2.24

public class OptimaleStueckzahl
{
    public static void main(String[] args)
    {
        // Deklaration

        int preis;
        int stueckzahl;
        double erloes;
        double kosten;
        double gewinn;


        // Initialisierung

        preis = 60;


        // Berechnung für 0 Stück

        stueckzahl = 0;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 20 Stück

        stueckzahl = 20;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 40 Stück

        stueckzahl = 40;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 60 Stück

        stueckzahl = 60;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 80 Stück

        stueckzahl = 80;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 100 Stück

        stueckzahl = 100;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);


        // Berechnung für 110 Stück

        stueckzahl = 110;

        erloes = stueckzahl * preis;

        kosten = 0.015 * stueckzahl * stueckzahl * stueckzahl
               - 1.9 * stueckzahl * stueckzahl
               + 92 * stueckzahl + 800;

        gewinn = erloes - kosten;

        System.out.println("Stueckzahl: " + stueckzahl);
        System.out.println("Gewinn: " + gewinn);
    }
}