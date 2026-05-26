using System;

namespace POO_2
{
    public class Rectangulo : Figura
    {
        public double basefigura {get; set;}
        public double altura {get; set;}

         public Rectangulo (double basefigura, double altura)
        {
            this.basefigura = basefigura;
            this.altura = altura;
        }

        public override double calcularArea()
        {
            double area = basefigura * altura;
            return area;

        }
    }
}