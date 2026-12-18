// b05_kontrollstruktur
// b_for

public class EinMalSieben
{
	public static void main(String[] args)
	{
		int faktor   = 7;
		int ergebnis = 0;

		System.out.println();
		System.out.println("EinMalSieben");
		System.out.println("============");

		for (int i = 1; i <= 10; i++)
		{

			ergebnis = i * faktor;
			System.out.println(ergebnis);
		}

	}
}

