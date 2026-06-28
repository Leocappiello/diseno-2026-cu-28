import { Empleado } from "./empleado";

export class Usuario {
    private readonly empleado: Empleado;

    constructor(empleado: Empleado) {
        this.empleado = empleado;
    }

    obtenerEmpleado(): string | null {
        return this.empleado.obtenerCM()
    }
}