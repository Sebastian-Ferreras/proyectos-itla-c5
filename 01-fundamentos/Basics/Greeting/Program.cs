
Console.WriteLine("Cual es tu nombre?");
string nombre = Console.ReadLine(); 

// nota: Console.ReadLine(); siempre devuelve un string,
// para otro tipo de datos usamos TipoDato.Parse(Console.ReadLine());

Console.WriteLine("Cual es tu edad?");
int edad = int.Parse(Console.ReadLine());

Console.WriteLine($"Hola, {nombre} tienes {edad} anos de edad");