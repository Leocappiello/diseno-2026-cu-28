// fake persistance
import bolsinesData from '../persistance/bolsines.json'
import { CambioEstadoBolsin } from './cambioEstadoBolsin'
import { CambioEstadoDocumentacion } from './cambioEstadoDocumentacion'
import { Estado } from './estado'
import { ComisionMedica } from './comisionMedica'
import { Remito } from './remito'
import { DetalleRemito } from './detalleRemito'
import { Documentacion } from './documentacion'
import { TipoDocumento } from './tipoDocumento'

export class Bolsin {
    private readonly fecha: string;
    private readonly numeroBolsin: string;
    private readonly numeroPrecinto: string;
    private readonly peso: number;
    private readonly comisionMedica: ComisionMedica;
    private readonly cambioEstadoBolsin: CambioEstadoBolsin[];
    private readonly remitos: Remito[];

    constructor(
        fecha: string,
        numeroBolsin: string,
        numeroPrecinto: string,
        peso: number,
        comisionMedica: ComisionMedica,
        cambioEstadoBolsin: CambioEstadoBolsin[],
        remitos: Remito[]
    ) {
        this.fecha = fecha;
        this.numeroBolsin = numeroBolsin;
        this.numeroPrecinto = numeroPrecinto;
        this.peso = peso;
        this.comisionMedica = comisionMedica;
        this.cambioEstadoBolsin = cambioEstadoBolsin;
        this.remitos = remitos;
    }

    getNroPrecinto(): string {
        return this.numeroPrecinto;
    }

    getNumerobolsin(): string {
        return this.numeroBolsin;
    }

    sosEnviado(): boolean {
        const actual = this.cambioEstadoBolsin.find(ce => ce.sosActual());
        return actual?.sosEnviado() ?? false;
    }

    esTuCMOrigen(cmNombre: string | null): boolean {
        if (cmNombre === this.comisionMedica.getNombre()) {
            return this.mostrarDatos();
        }
        return false;
    }

    mostrarDatos(): boolean {
        return true;
    }

    getCMOrigenNombre(): string {
        return this.comisionMedica.getNombre();
    }

    obtenerInformacionRemito(): { numero: number; documentos: string[] }[] {
        return this.remitos.map(remito => ({
            numero: remito.getNumero(),
            documentos: remito.mostrarInformacionRemito()
        }));
    }

    crearCEBolsin(estadoBolsin: Estado, estadoRemito: Estado, estadoDoc: Estado, fechaHoraActual: string): void {
        const actual = this.cambioEstadoBolsin.find(ce => ce.sosActual());
        actual?.setFechaHoraFin(fechaHoraActual);
        this.cambioEstadoBolsin.push(new CambioEstadoBolsin(fechaHoraActual, '', estadoBolsin));

        for (const remito of this.remitos) {
            remito.setEstado(estadoRemito);
            remito.actualizarEstadoDoc(estadoDoc, fechaHoraActual);
        }
    }

    static obtenerTodos(): Bolsin[] {
        return bolsinesData.map(b =>
            new Bolsin(
                b.fecha,
                b.numeroBolsin,
                b.numeroPrecinto,
                b.peso,
                new ComisionMedica(
                    b.comisionMedica.codigo,
                    b.comisionMedica.nombre,
                    b.comisionMedica.direccion,
                    b.comisionMedica.email,
                    b.comisionMedica.telefono
                ),
                b.cambioEstadoBolsin.map(ce =>
                    new CambioEstadoBolsin(
                        ce.fechaHoraInicio,
                        ce.fechaHoraFin,
                        new Estado(ce.estado.nombre)
                    )
                ),
                b.remitos.map(r =>
                    new Remito(
                        r.fecha,
                        r.numero,
                        r.detallesRemito.map(d =>
                            new DetalleRemito(
                                d.areaCMCDestino,
                                new Documentacion(
                                    d.documentacion.asunto,
                                    d.documentacion.fechaPase,
                                    d.documentacion.numero,
                                    new TipoDocumento(d.documentacion.tipoDocumento.nombre),
                                    [new CambioEstadoDocumentacion(
                                        d.documentacion.cambioEstado.fechaHoraInicio,
                                        d.documentacion.cambioEstado.fechaHoraFin,
                                        new Estado(d.documentacion.cambioEstado.estado.nombre)
                                    )]
                                )
                            )
                        ),
                        new Estado(r.estado.nombre)
                    )
                )
            )
        );
    }
}
