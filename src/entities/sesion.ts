import { Usuario } from "./usuario";

export class Sesion {
    private readonly usuario: Usuario;

    constructor(
        usuario: Usuario
    ) {
        this.usuario = usuario;
    }

    buscarUsuarioLog(): string | null {
        return this.usuario.obtenerEmpleado()
    }
}