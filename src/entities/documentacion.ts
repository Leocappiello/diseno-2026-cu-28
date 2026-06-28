import { TipoDocumento } from "./tipoDocumento";
import { CambioEstadoDocumentacion } from "./cambioEstadoDocumentacion";
import { Estado } from "./estado";

export class Documentacion {
    private readonly asunto: string;
    private readonly fechaPase: string;
    private readonly numero: string;
    private readonly tipoDocumento: TipoDocumento;
    private readonly cambiosEstado: CambioEstadoDocumentacion[];

    constructor(asunto: string, fechaPase: string, numero: string, tipoDocumento: TipoDocumento, cambiosEstado: CambioEstadoDocumentacion[] = []) {
        this.asunto = asunto;
        this.fechaPase = fechaPase;
        this.numero = numero;
        this.tipoDocumento = tipoDocumento;
        this.cambiosEstado = cambiosEstado;
    }

    getAsunto(): string {
        return this.asunto;
    }

    mostrarTipoDocumentacion(): string {
        return this.tipoDocumento.getNombre();
    }

    aceptar(estado: Estado, fechaHoraActual: string): void {
        const actual = this.cambiosEstado.find(ce => ce.sosActual());
        actual?.setFechaHoraFin(fechaHoraActual);
        this.cambiosEstado.push(new CambioEstadoDocumentacion(fechaHoraActual, '', estado));
    }
}