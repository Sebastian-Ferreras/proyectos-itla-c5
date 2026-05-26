using System;
using System.Xml.Serialization;

namespace POO_2
{
    public class Circulo : Figura
    {
        public double radio {get; set;}

        public Circulo (double radio)
        {
            this.radio = radio;
        }

        public override double calcularArea()
        {
            double area = Math.PI * Math.Pow(radio,2);
            return area;
        }

    }
}