export class Estado {
    private readonly nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    esEnviado(): boolean { return this.nombre === 'ENVIADO'; }
    esRecibidoEnCMDestino(): boolean { return this.nombre === 'RECIBIDO_EN_CM_DESTINO'; }
    esRecibidoYAceptado(): boolean { return this.nombre === 'RECIBIDO_Y_ACEPTADO'; }
    esRecibidaYAceptada(): boolean { return this.nombre === 'RECIBIDA_Y_ACEPTADA'; }
    getNombre(): string { return this.nombre; }
}