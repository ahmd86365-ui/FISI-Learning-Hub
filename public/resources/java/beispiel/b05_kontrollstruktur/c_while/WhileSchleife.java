// b05_kontrollstrucktur
//c_while

import java.io.*;

public class WhileSchleife
{
	public static void main(String[] args) throws Exception
	{
		InputStreamReader eingabeLeser;
		BufferedReader    gepufferterLeser;
		String            eingabeText = "";
		int               eingabeZahl = 0;

		eingabeLeser     = new InputStreamReader(System.in);
		gepufferterLeser = new BufferedReader(eingabeLeser);

		// Die While-Schleife enthaelt im ihrem Kopf eine Bedinung
		// Ein Bedinung ist ein Ausdruck, der einen Wahrheitswert
		// hat ( true oder false, Typ: boolean).
		// Diese Bedinnung wird VOR jedem Schleifendurchlauf durchlaufen.
		// Wenn nicht, findet keine Wiederholung (mehr) statt.
		// != bedeutet ungleich.


		while(eingabeZahl != 4711)

		{
			System.out.print("Bitte die PIN eingeben: ");

			eingabeText = gepufferterLeser.readLine();
			eingabeZahl = Integer.parseInt(eingabeText);
		}

		System.out.println();
		System.out.println("Login Erfolgt..!");

	}
}
