// u03_objekt
// auf3.05

public class FeierabendRechner2
{
    public static void main(String[] args)
    {
        Uhr uhr = new Uhr();


        int aktStunde = uhr.gibUhrzeitStunde();
        int aktMinute = uhr.gibUhrzeitMinute();

        System.out.println();


        System.out.println(aktStunde + ":" + aktMinute + "Uhr" );
        System.out.println("Feierabend um 16.45 Uhr");

        int feierabendInMinuten = 16 * 60 + 45;
        int aktuellInMinuten = aktStunde * 60 + aktMinute;
        int diffMinuten = feierabendInMinuten - aktuellInMinuten;

        int restStunden = diffMinuten / 60;
        int restMinuten = diffMinuten % 60;

        System.out.println("Das ist in " + restStunden + " Std. " + restMinuten + " Min.");



        aktStunde = 15;
        aktMinute = 30;

        System.out.println(aktStunde + ":" + aktMinute + "Uhr" );
        System.out.println("Feierabend um 16.45 Uhr");

        feierabendInMinuten = 16 * 60 + 45;
        aktuellInMinuten = aktStunde * 60 + aktMinute;
        diffMinuten = feierabendInMinuten - aktuellInMinuten;

        restStunden = diffMinuten / 60;
        restMinuten = diffMinuten % 60;

        System.out.println("Das ist in " + restStunden + " Std. " + restMinuten + " Min.");


        
        aktStunde = 16;
        aktMinute = 30;

        System.out.println(aktStunde + ":" + aktMinute + "Uhr" );
        System.out.println("Feierabend um 16.45 Uhr");

        feierabendInMinuten = 16 * 60 + 45;
        aktuellInMinuten = aktStunde * 60 + aktMinute;
        diffMinuten = feierabendInMinuten - aktuellInMinuten;

        restStunden = diffMinuten / 60;
        restMinuten = diffMinuten % 60;

        System.out.println("Das ist in " + restStunden + " Std. " + restMinuten + " Min.");



 
    }

}