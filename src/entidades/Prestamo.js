export class Prestamo {
    constructor(libro, usuario) {
        this.libro = libro;
        this.usuario = usuario;
        this.fechaPrestamo = new Date();
        this.fechaDevolucion = null;
        this.multa = 0;
    }

    // Método tradicional  registrarDevolucion()
    registrarDevolucion() {
        this.fechaDevolucion = new Date();
        this.multa = this.calcularMulta();
        this.libro.devolver(); // Marca el libro como disponible
    }

    // Método flecha calcularMulta()
    calcularMulta = () => {
        if (!this.fechaDevolucion) return 0;

        const dias = this._diasTranscurridos();
        const diasRetraso = Math.max(0, dias - 15); // 15 días de préstamo base
        return diasRetraso * 2;
    };

    // Método tradicional privado para calcular días transcurridos
    _diasTranscurridos() {
        if (!this.fechaDevolucion) return 0;

        const msPorDia = 1000 * 60 * 60 * 24;
        const diferencia = this.fechaDevolucion - this.fechaPrestamo;
        return Math.floor(diferencia / msPorDia);
    }


    infoPrestamo() {
        const estado = () => this.fechaDevolucion ? "Devuelto" : "En préstamo";

        return `
Usuario: ${this.usuario}
Libro: ${this.libro.descripcion}
Fecha de préstamo: ${this.fechaPrestamo.toLocaleDateString()}
Estado: ${estado()}
Multa: $${this.multa}
    `;
    }
}