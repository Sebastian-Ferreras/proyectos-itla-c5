using System;


namespace POO_2
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Figura circulo = new Circulo(1);
            Figura rectangulo = new Rectangulo(3,16);
            Figura triangulo = new Triangulo(5,15);
            List<Figura> figuras = new List<Figura>();
            figuras.Add(circulo);
            figuras.Add(rectangulo);
            figuras.Add(triangulo);
            foreach (Figura figura in figuras)
            {
                Console.WriteLine($"El area de la figura es: {figura.calcularArea()}");
            }
        }
    }
   
}