using System;
using System.Data.Common;

namespace POO_1
{
    public class CuentaBancaria
    {
        private int numeroCuenta {get; set;}
        private string titular {get; set;}
        private double saldo {get; set;}

        public CuentaBancaria(int numero, string titular, double saldoInicial)
        {
            if (saldoInicial < 0)
            {
                throw new ArgumentOutOfRangeException(nameof(saldo), "El saldo no puede ser negativo");
            }
            this.numeroCuenta = numero;
            this.titular = titular;
            this.saldo = saldoInicial;
        
        }

        public void depositar(double monto)
        {
            if (monto <= 0)
            {
                Console.WriteLine("Error. Ingrese un monto valido para despositar");
            }
            else
            {
                saldo = saldo + monto;
                Console.WriteLine("Deposito exitoso. Su saldo actual es: " + saldo);
            }
            
        }

        public void retirar(double monto)
        {
            if (monto > saldo)
            {
                Console.WriteLine("Error. Fondos insuficientes");
            }
            else if (monto <= 0)
            {
                Console.WriteLine("Error. Ingrese un monto valido para retirar");
            }
            else
            {
                saldo = saldo - monto;
                Console.WriteLine("Retiro exitoso. Su saldo actual es: " + saldo);
            }
            
            
        }

        public void consultarSaldo()
        {
            Console.WriteLine($"Saldo actual: {saldo}");
        }

        public void mostrarInfo()
        {
            Console.WriteLine($"Titular de la cuenta es: {titular} ");
            Console.WriteLine($"Saldo disponible: {saldo}");
        }

    }

}