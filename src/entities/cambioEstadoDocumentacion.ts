import { Estado } from './estado'

export class CambioEstadoDocumentacion {
    private readonly fechaHoraInicio: string;
    private fechaHoraFin: string;
    private readonly estado: Estado;

    constructor(fechaHoraInicio: string, fechaHoraFin: string, estado: Estado) {
        this.fechaHoraInicio = fechaHoraInicio;
        this.fechaHoraFin = fechaHoraFin;
        this.estado = estado;
    }

    setFechaHoraFin(fechaHoraFin: string): void {
        this.fechaHoraFin = fechaHoraFin;
    }

    sosActual(): boolean {
        return !this.fechaHoraFin;
    }
}
