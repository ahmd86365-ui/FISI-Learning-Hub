// b03_objekt
// auf3.06

public class GesundheitsCheck
{
    public static void main(String[] args)
    {
        BMIRechner rechner = new BMIRechner();

        double gewicht = 72.0;
        double groesse = 1.80;

        double bmi = rechner.bodyMassIndex(gewicht, groesse);
        System.out.println("BMI = " + bmi );


        String kategorie = rechner.gewichtsKategorie(bmi);
        System.out.println("Gewichtskategorie = " + kategorie);
 
    }
}