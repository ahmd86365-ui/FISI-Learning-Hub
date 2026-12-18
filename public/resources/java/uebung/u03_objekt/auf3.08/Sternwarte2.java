// u03_objekt
// auf3.08


public class Sternwarte2
{
    public static void main(String[] args)
    {

        NaturKonstanten naturKonstanten = new NaturKonstanten();
        Pluto pluto = new Pluto();
        


        int lichtgeschwindigkeit = naturKonstanten.lichtgeschwindigkeitInKmProMin();


        long plutoMinuten   = pluto.entfernungZurSonneKm() / lichtgeschwindigkeit;

        long stunden = plutoMinuten / 60;
        long minuten = plutoMinuten % 60;

       
        System.out.println("Licht von der Sonne zum Pluto:     " + plutoMinuten + " Minuten");
        System.out.println("Licht von der Sonne zum Pluto:     " + stunden + " Stunden " + minuten + " Minuten" );





        
    }
}