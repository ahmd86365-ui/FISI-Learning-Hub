// u03_objekt
// auf3.07

import java.util.jar.JarInputStream;

public class Sternwarte
{
    public static void main(String[] args)
    {

        Jupiter jupiter = new Jupiter();
        Mars mars = new Mars();
        NaturKonstanten naturKonstanten = new NaturKonstanten();
        Pluto pluto = new Pluto();
        


        int lichtgeschwindigkeit = naturKonstanten.lichtgeschwindigkeitInKmProMin();

        int marsMinuten    = mars.entfernungZurSonneKm() / lichtgeschwindigkeit;
        int jupiterMinuten = jupiter.entfernungZurSonneKm() / lichtgeschwindigkeit;
        long plutoMinuten   = pluto.entfernungZurSonneKm() / lichtgeschwindigkeit;

        System.out.println("Licht von der Sonne zum Mars:      " + marsMinuten + " Minuten");
        System.out.println("Licht von der Sonne zum Jupiter:   " + jupiterMinuten + " Minuten");
        System.out.println("Licht von der Sonne zum Pluto:     " + plutoMinuten + " Minuten");



        
    }
}