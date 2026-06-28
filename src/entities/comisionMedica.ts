export class ComisionMedica {
    private readonly codigo: string;
    private readonly nombre: string;
    private readonly direccion: string;
    private readonly email: string;
    private readonly telefono: string;

    constructor(codigo: string, nombre: string, direccion: string, email: string, telefono: string) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.direccion = direccion;
        this.email = email;
        this.telefono = telefono;
    }

    getCodigo(): string {
        return this.codigo;
    }

    getNombre(): string {
        return this.nombre;
    }

    getDireccion(): string {
        return this.direccion;
    }

    getEmail(): string {
        return this.email;
    }

    getTelefono(): string {
        return this.telefono;
    }
}