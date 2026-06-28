export class TipoDocumento {
    private readonly nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    getNombre(): string {
        return this.nombre; 
    }
}