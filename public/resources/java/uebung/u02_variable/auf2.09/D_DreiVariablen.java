// u02_varibalen
// auf 2.09

public class D_DreiVariablen
{
public static void main(String[] args)
{
    int a;
    int b;
    int c;

    a = 30;             // Schritt 1
    b = 7;              // Schritt 2
    c = a % b;          // Schritt 3
    a = b / c;          // Schritt 4
    b = b / 10;         // Schritt 5
    c = a + b * 5;      // Schritt 6             
    b = a;              // Schritt 7
    a = 42;             // Schritt 8


    System.out.println(c);
    System.out.println(b);  
    System.out.println(a);
}

}