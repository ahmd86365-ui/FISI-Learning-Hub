// u05_kontrollstrucktur
// auf5.07c


public class NewYorkTimes
{
    public static void main(String[] args)
    {
        System.out.println();
        System.out.println("Delivering The New York Times");

        for (int avenue = 5; avenue <= 7; avenue++)
        {
            System.out.println("Reaching the " + avenue + "th avenue");
            System.out.println();

            for (int haus = 21; haus <= 25; haus = haus + 2)
            {
                System.out.println("Enter No " + haus);

                for (int stock = 0; stock <= 2; stock++)
                {
                    System.out.println("Delivered in No " + haus + ", floor " + stock);
                }

                System.out.println();
            }

            System.out.println("------------------------");
        }
    }
}