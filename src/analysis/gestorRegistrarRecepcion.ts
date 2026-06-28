import { Bolsin } from "../entities/bolsin";
import { Sesion } from "../entities/sesion";
import { Estado } from "../entities/estado";

export class GestorRegistrarRecepcion {
    private readonly activa: Sesion;
    private cmOrigen: string | null;
    private filtrados: Bolsin[];
    private bolsinSeleccionado: Bolsin | null;

    constructor(activa: Sesion) {
        this.activa = activa;
        this.cmOrigen = null;
        this.filtrados = [];
        this.bolsinSeleccionado = null;
    }

    // 3-4: obtiene CM del usuario logueado y la almacena
    registrarRecepcion(): string | null {
        this.cmOrigen = this.buscarCMUsuarioLogeado();
        return this.cmOrigen;
    }

    getCMOrigen(): string | null {
        return this.cmOrigen;
    }

    buscarCMUsuarioLogeado(): string | null {
        return this.activa.buscarUsuarioLog();
    }

    // 12-15: busca todos los bolsines enviados para la CM del usuario
    buscarBolsines(): Bolsin[] {
        this.filtrados = Bolsin.obtenerTodos()
            .filter(b => b.sosEnviado() && b.esTuCMOrigen(this.cmOrigen));
        return this.filtrados;
    }

    // 19: EB selecciona un bolsín del listado
    tomarSeleccionBolsin(bolsin: Bolsin): void {
        this.bolsinSeleccionado = bolsin;
    }

    // 20-25: obtiene remitos y documentación del bolsín seleccionado
    obtenerInformacionRemito(): { numero: number; documentos: string[] }[] {
        return this.bolsinSeleccionado?.obtenerInformacionRemito() ?? [];
    }

    // 33-45: confirma y actualiza estados (flujo opción 1)
    tomarConfirmacion(): boolean {
        if (!this.bolsinSeleccionado) return false;

        const fechaHora = new Date().toISOString();
        this.bolsinSeleccionado.crearCEBolsin(
            new Estado('RECIBIDO_EN_CM_DESTINO'),
            new Estado('RECIBIDO_Y_ACEPTADO'),
            new Estado('RECIBIDA_Y_ACEPTADA'),
            fechaHora
        );
        return true;
    }
}
