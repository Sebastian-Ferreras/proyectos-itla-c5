using System;
using System.Formats.Asn1;

namespace POO_2
{
    public class Triangulo : Figura
    {
        public double basefigura {get; set;}
        public double altura {get; set;}

        public Triangulo (double basefigura, double altura)
        {
            this.basefigura = basefigura;
            this.altura = altura;
        }

        public override double calcularArea()
        {
            double area = basefigura * altura / 2;
            return area;
        }
    }
}

    