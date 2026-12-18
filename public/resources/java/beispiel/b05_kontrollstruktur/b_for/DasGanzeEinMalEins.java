// b05_kontrollstruktur
// b_for

public class DasGanzeEinMalEins
{
	public static void main(String[] args)
	{
		
		int ergebnis = 0;

		System.out.println();
		System.out.println();
		System.out.println("            ( EinMalEins )");
		System.out.println("=======================================");

        for(int faktor   = 1; faktor <= 10; faktor++  )
        {

		    for(int i= 1; i <= 10; i++)
		    {

			   ergebnis = i * faktor;
			   System.out.printf("%3d ", ergebnis);
		    }

		    System.out.println();
        }


	}
}