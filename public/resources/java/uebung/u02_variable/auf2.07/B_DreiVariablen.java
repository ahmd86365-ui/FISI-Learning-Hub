// u02_varibalen
// auf 2.07

public class B_DreiVariablen
{
public static void main(String[] args)
{
    int a;
    int b;
    int c;

    a = 200;            // Schritt 1
    b = 800;            // Schritt 2
    c = a - b;          // Schritt 3
    a = b;              // Schritt 4
    b = 42;             // Schritt 5
    c = c + 500;        // Schritt 6  


    System.out.println(a);
    System.out.println(b);
    System.out.println(c);


}

}