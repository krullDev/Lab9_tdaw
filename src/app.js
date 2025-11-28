import { BibliotecaService } from './servicios/BibliotecaService.js';
import { mostrarInfoFlecha } from './helpers/Funciones.js';
import { Libro } from './entidades/Libro.js';

// Demostración función helper
console.log(mostrarInfoFlecha());

// Crear instancia del servicio
const biblioteca = new BibliotecaService();
console.log(biblioteca.infoSistema());

// Agregar datos usando diferentes métodos
biblioteca.agregarLibro("Cien años de soledad", "García Márquez", "123456");
biblioteca.registrarUsuario("Ana Torres", "001");

// Uso de método estático con función flecha
const libroDemo = Libro.crearLibroDemo();
biblioteca.libros.push(libroDemo);

// Buscar libros (con callback tradicional)
biblioteca.buscarLibroPorTitulo("soledad", function(resultados) {
  console.log("\nResultados de búsqueda (tradicional):");
  resultados.forEach(libro => console.log(libro.descripcion));
});

// Buscar usuarios (con callback flecha)
biblioteca.buscarUsuarioPorNombre("ana", resultados => {
  console.log("\nUsuarios encontrados (flecha):");
  resultados.forEach(user => console.log(user.nombre));
});

// PARTE 4: Implementar app.js

// Simular un préstamo
console.log("\n=== REGISTRANDO PRÉSTAMO ===");

const prestamo = biblioteca.registrarPrestamo("123456", "001");

if (prestamo) {
  console.log(prestamo.infoPrestamo());
}

// Simular devolución después de "20 días"
console.log("\nEsperando simulación de devolución (setTimeout)...");

// setTimeout para simular el paso del tiempo
setTimeout(() => {

  // Ajustar fecha de préstamo para simular retraso
  prestamo.fechaPrestamo.setDate(prestamo.fechaPrestamo.getDate() - 20);

  prestamo.registrarDevolucion();

  console.log("\n=== PRÉSTAMO DESPUÉS DE DEVOLUCIÓN ===");
  console.log(prestamo.infoPrestamo());

  // Buscar préstamos por usuario (callback tradicional)
  console.log("\n=== PRÉSTAMOS POR USUARIO ===");
  biblioteca.buscarPrestamosPorUsuario("001", function(resultados) {
    resultados.forEach(p => console.log(p.infoPrestamo()));
  });

  // Calcular multas totales con reduce
  console.log("\n=== MULTAS TOTALES ===");
  const totalMultas = biblioteca.calcularMultasPendientes();
  console.log("Total de multas acumuladas: $" + totalMultas);

}, 2000); // 2 segundos de espera para simulación
