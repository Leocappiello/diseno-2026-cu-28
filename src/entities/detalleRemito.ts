import { Documentacion } from "./documentacion";
import { Estado } from "./estado";

export class DetalleRemito {
    private readonly areaCMCDestino: string;
    private readonly documentacion: Documentacion;

    constructor(areaCMCDestino: string, documentacion: Documentacion) {
        this.areaCMCDestino = areaCMCDestino;
        this.documentacion = documentacion;
    }

    aceptarDocumentacion(estado: Estado, fechaHoraActual: string): void {
        this.documentacion.aceptar(estado, fechaHoraActual);
    }

    getDocumentacion(): Documentacion {
        return this.documentacion;
    }

    mostrarDocumentacion(): string {
        return `${this.documentacion.mostrarTipoDocumentacion()} - ${this.documentacion.getAsunto()}`;
    }
}