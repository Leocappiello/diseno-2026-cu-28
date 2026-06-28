import { ComisionMedica } from "./comisionMedica";
// fake persistance
import empleados from '../persistance/empleados.json'

export interface IEmpleado {
    nombre: string;
    apellido: string;
    email: string;
    comisionMedica: {
        codigo: string;
        nombre: string;
        direccion: string;
        email: string;
        telefono: string;
    };
}

export class Empleado {
    private readonly comisionMedica: ComisionMedica;
    private readonly empleados: IEmpleado[];

    constructor(
        comisionMedica: ComisionMedica
    ) {
        this.comisionMedica = comisionMedica;
        this.empleados = empleados as IEmpleado[]
    }

    obtenerCM(): string | null {
        const nombreCM = this.comisionMedica.getNombre();

        // simulate persistency
        for (const empleado of this.empleados) {
            if (this.esTuCM(empleado.comisionMedica.nombre, nombreCM)) {
                console.log(`Empleado encontrado: ${empleado.nombre} ${empleado.apellido}`);
                return this.mostrarCM(empleado.comisionMedica.nombre)
            }
        }

        return null;
    }

    esTuCM(nombreCM: string, nombreBuscado: string): boolean {
        return nombreCM === nombreBuscado;
    }

    mostrarCM(cm: string): string {
        return cm
    }
}