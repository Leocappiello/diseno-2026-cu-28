import { DetalleRemito } from "./detalleRemito";
import { Estado } from "./estado";

export class Remito {
    private readonly fecha: string;
    private readonly numero: number;
    private readonly detalleRemito: DetalleRemito[];
    private estado: Estado;

    constructor(fecha: string, numero: number, detalleRemito: DetalleRemito[], estado: Estado) {
        this.fecha = fecha;
        this.numero = numero;
        this.detalleRemito = detalleRemito;
        this.estado = estado;
    }

    getNumero(): number {
        return this.numero;
    }

    setEstado(estado: Estado): void {
        this.estado = estado;
    }

    actualizarEstadoDoc(estado: Estado, fechaHoraActual: string): void {
        for (const detalle of this.detalleRemito) {
            detalle.aceptarDocumentacion(estado, fechaHoraActual);
        }
    }

    mostrarInformacionRemito(): string[] {
        return this.detalleRemito.map(d => d.mostrarDocumentacion());
    }
}