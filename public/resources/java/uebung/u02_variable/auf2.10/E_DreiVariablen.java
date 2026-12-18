// u02_varibalen
// auf 2.10

public class E_DreiVariablen
{
public static void main(String[] args)
{
    int a;
    int b;
    int c;

    a = 8;                              // Schritt 1
    b = 5;                              // Schritt 2
    c = 5 * (a - 2) - (8 % b);          // Schritt 3
    a = c - 2 * b;                      // Schritt 4
    b = 4 * b - a;                      // Schritt 5
    c = c / 3 - b;                      // Schritt 6
    b = a - 10;                         // Schritt 7
    a = b * c;                          // Schritt 8


    System.out.println(c);
    System.out.println(b);  
    System.out.println(a);
}

}