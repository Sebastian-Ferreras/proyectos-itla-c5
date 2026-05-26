using System;
using System.Data.Common;

namespace POO_1
{
    internal class Program
    {
        static void Main(string[] args)
        {
            CuentaBancaria cuenta1 = new CuentaBancaria(08, "Sebastian Ferreras", 3500);
            CuentaBancaria cuenta2 = new CuentaBancaria(11, "Alejandro Perez", 5000);

            cuenta1.depositar(1000);
            cuenta1.retirar(500);
            cuenta1.consultarSaldo();
            cuenta1.mostrarInfo();

            cuenta2.depositar(2000);
            cuenta2.retirar(750);
            cuenta2.consultarSaldo();
            cuenta2.mostrarInfo();

        }
    }
}