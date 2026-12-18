// u02_varibalen
// auf 2.08

public class C_DreiVariablen
{
public static void main(String[] args)
{
    int a;
    int b;
    int c;

    a = 30;             // Schritt 1
    b = 70;             // Schritt 2
    c = a;              // Schritt 3
    a = b;              // Schritt 4
    System.out.println(c);
    c = a;              // Schritt 5
    System.out.println(b);
    a = 99;             // Schritt 6
    b = a;              // Schritt 7
    System.out.println("b");
    a = c;              // Schritt 8
    System.out.println(a);  

}

}