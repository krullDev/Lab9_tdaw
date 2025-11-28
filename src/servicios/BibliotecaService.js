import { Libro } from '../entidades/Libro.js';
import { Usuario } from '../entidades/Usuario.js';
import { Prestamo } from '../entidades/Prestamo.js';
import { formatearFechaTradicional } from '../helpers/Funciones.js';

export class BibliotecaService {
  constructor() {
    this.libros = [];
    this.usuarios = [];
    this.prestamos = []; // Registra todos los préstamos
    this.inicioSistema = new Date();
  }

  // Función tradicional
  agregarLibro(titulo, autor, isbn) {
    const libro = new Libro(titulo, autor, isbn);
    this.libros.push(libro);
    return libro;
  }

  // Función flecha asignada a propiedad
  registrarUsuario = (nombre, id) => {
    const usuario = new Usuario(nombre, id);
    this.usuarios.push(usuario);
    return usuario;
  };

  // Método flecha registrarPrestamo()
  registrarPrestamo = (libroId, usuarioId) => {
    const libro = this.libros.find(l => l.isbn === libroId);
    const usuario = this.usuarios.find(u => u.id === usuarioId);

    if (!libro || !usuario) {
      console.log("No se pudo registrar el préstamo: libro o usuario no encontrados.");
      return null;
    }

    if (!libro.disponible) {
      console.log("El libro no está disponible para préstamo.");
      return null;
    }

    libro.prestar();

    const prestamo = new Prestamo(libro, usuario);
    this.prestamos.push(prestamo);

    return prestamo;
  };

  // Método que usa función tradicional externa
  infoSistema() {
    return `Sistema iniciado el: ${formatearFechaTradicional(this.inicioSistema)}`;
  }

  // Método con callback tradicional
  buscarLibroPorTitulo(titulo, callback) {
    const resultado = this.libros.filter(function(libro) {
      return libro.titulo.toLowerCase().includes(titulo.toLowerCase());
    });
    callback(resultado);
  }

  // Método con callback flecha
  buscarUsuarioPorNombre(nombre, callback) {
    const resultado = this.usuarios.filter(user => 
      user.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    callback(resultado);
  }

  // Método con callback tradicional
  buscarPrestamosPorUsuario(usuarioId, callback) {
    const prestamosUsuario = this.prestamos.filter(function(p) {
      return p.usuario.id === usuarioId;
    });

    callback(prestamosUsuario);
  }

  // Método flecha calcularMultasPendientes()
  calcularMultasPendientes = () => {
    return this.prestamos.reduce((total, prestamo) => {
      // suma solo las multas de los préstamos que ya tienen fechaDevolucion
      return total + prestamo.multa;
    }, 0);
  };
}
