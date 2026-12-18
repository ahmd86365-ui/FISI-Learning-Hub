
import java.io.*;

public class Pfund3 {

    public static void main(String[] args) throws Exception 
    {

        InputStreamReader input = new InputStreamReader(System.in);
        BufferedReader tastatur = new BufferedReader(input);

        int euroBetrag;
        double pfundBetrag;

        System.out.print("Bitte den Euro-Betrag eingeben: ");
        euroBetrag = Integer.parseInt(tastatur.readLine());

        pfundBetrag = euroBetrag * 0.7583;

        System.out.println();
        System.out.println("Wechsel-Betrag:");
        System.out.println("================");
        System.out.println(pfundBetrag + " Pfund");

    }
}
