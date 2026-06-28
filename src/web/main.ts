import { GestorRegistrarRecepcion } from '../analysis/gestorRegistrarRecepcion'
import { Bolsin } from '../entities/bolsin'
import { Sesion } from '../entities/sesion'
import { Usuario } from '../entities/usuario'
import { Empleado } from '../entities/empleado'
import { ComisionMedica } from '../entities/comisionMedica'

// usuario logueado pertenece a OSDE
const cmSimulada = new ComisionMedica('CM001', 'OSDE', 'Av. Santa Fe 1234, Buenos Aires', 'contacto@osde.com', '+54 11 4000-0000');
const sesionActiva = new Sesion(new Usuario(new Empleado(cmSimulada)));

const gestor = new GestorRegistrarRecepcion(sesionActiva);
let opcionSeleccionada: number | null = null;
let bolsinActual: { numeroBolsin: string; numeroPrecinto: string; cmOrigen: string; objeto: Bolsin } | null = null;
let bolsinesDisponibles: Bolsin[] = [];

function mostrarSeccion(id: string) {
    document.querySelectorAll<HTMLElement>('section[data-step]').forEach(s => s.classList.add('hidden'));
    document.getElementById(id)?.classList.remove('hidden');
}

function renderBolsines(bolsines: Bolsin[]) {
    const tbody = document.getElementById('tbody-bolsines')!;
    tbody.innerHTML = '';
    ocultarErrorFiltro();

    if (bolsines.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-msg">No hay bolsines disponibles</td></tr>';
        return;
    }

    bolsines.forEach(b => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${b.getNumerobolsin()}</strong></td>
            <td>${b.getNroPrecinto()}</td>
            <td>${b.getCMOrigenNombre()}</td>
            <td><span class="tag tag-enviado">ENVIADO</span></td>
        `;
        tr.addEventListener('click', () => seleccionarBolsin(b, tr));
        tbody.appendChild(tr);
    });
}

function mostrarErrorFiltro(msg: string) {
    const el = document.getElementById('error-filtro')!;
    el.textContent = msg;
    el.classList.add('visible');
    document.getElementById('tbody-bolsines')!.innerHTML =
        '<tr><td colspan="4" class="empty-msg">—</td></tr>';
}

function ocultarErrorFiltro() {
    document.getElementById('error-filtro')!.classList.remove('visible');
}

window.addEventListener('DOMContentLoaded', () => {
    const cm = gestor.registrarRecepcion();
    document.getElementById('cm-usuario')!.textContent = cm ?? '—';
    document.getElementById('cm-filtro')!.textContent = cm ?? '—';

    document.getElementById('btn-iniciar')!.addEventListener('click', iniciarRecepcion);
    document.getElementById('btn-ver-opciones')!.addEventListener('click', () => mostrarSeccion('step-opciones'));

    // Resaltar opción seleccionada
    document.querySelectorAll<HTMLInputElement>('input[name="opcion"]').forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.opcion-item').forEach(el => el.classList.remove('selected'));
            radio.closest('.opcion-item')?.classList.add('selected');
            opcionSeleccionada = parseInt(radio.value);
        });
    });

    document.getElementById('btn-ir-confirmacion')!.addEventListener('click', irAConfirmacion);
    document.getElementById('btn-confirmar')!.addEventListener('click', confirmar);

    // A6: no confirma → vuelve a selección de opciones (NO reinicia)
    document.getElementById('btn-cancelar')!.addEventListener('click', () => {
        mostrarSeccion('step-opciones');
    });

    // A1/A2: filtros
    document.getElementById('btn-filtrar')!.addEventListener('click', aplicarFiltro);
    document.getElementById('btn-limpiar-filtro')!.addEventListener('click', () => {
        (document.getElementById('filtro-precinto') as HTMLInputElement).value = '';
        (document.getElementById('filtro-cm') as HTMLInputElement).value = '';
        ocultarErrorFiltro();
        renderBolsines(bolsinesDisponibles);
    });

    // A3: confirmar recepción parcial
    document.getElementById('btn-confirmar-parcial')!.addEventListener('click', confirmarParcial);
    document.getElementById('btn-cancelar-parcial')!.addEventListener('click', () => mostrarSeccion('step-opciones'));

    // Navegación
    document.getElementById('btn-volver-inicio')!.addEventListener('click', reiniciar);
    document.getElementById('btn-volver-bolsines')!.addEventListener('click', () => mostrarSeccion('step-bolsines'));
    document.getElementById('btn-volver-remitos')!.addEventListener('click', () => mostrarSeccion('step-remitos'));
    document.getElementById('btn-nueva-recepcion')!.addEventListener('click', reiniciar);
    document.getElementById('btn-nueva-recepcion-alt')!.addEventListener('click', reiniciar);
});

// 3-4: carga todos los bolsines enviados para la CM del usuario
function iniciarRecepcion() {
    bolsinesDisponibles = gestor.buscarBolsines();
    (document.getElementById('filtro-precinto') as HTMLInputElement).value = '';
    (document.getElementById('filtro-cm') as HTMLInputElement).value = '';
    renderBolsines(bolsinesDisponibles);
    mostrarSeccion('step-bolsines');
}

// A1 y A2: filtra el listado y muestra error específico si no hay resultados
function aplicarFiltro() {
    const filtroPrecinto = (document.getElementById('filtro-precinto') as HTMLInputElement).value.trim().toLowerCase();
    const filtroCM = (document.getElementById('filtro-cm') as HTMLInputElement).value.trim().toLowerCase();

    let resultado = bolsinesDisponibles;

    if (filtroPrecinto) {
        resultado = resultado.filter(b => b.getNroPrecinto().toLowerCase().includes(filtroPrecinto));
        if (resultado.length === 0) {
            // A1: no se encontró bolsín con ese número de precinto
            mostrarErrorFiltro('A1 — No se encontró bolsín con el número de precinto ingresado.');
            return;
        }
    }

    if (filtroCM) {
        resultado = resultado.filter(b => b.getCMOrigenNombre().toLowerCase().includes(filtroCM));
        if (resultado.length === 0) {
            // A2: no se encontró bolsín con esa CM de origen
            mostrarErrorFiltro('A2 — No se encontró bolsín con la CM de origen ingresada.');
            return;
        }
    }

    ocultarErrorFiltro();
    renderBolsines(resultado);
}

// 5: EB selecciona un bolsín del listado
function seleccionarBolsin(b: Bolsin, tr: HTMLTableRowElement) {
    document.querySelectorAll('#tbody-bolsines tr').forEach(r => r.classList.remove('selected'));
    tr.classList.add('selected');

    bolsinActual = {
        numeroBolsin: b.getNumerobolsin(),
        numeroPrecinto: b.getNroPrecinto(),
        cmOrigen: b.getCMOrigenNombre(),
        objeto: b
    };

    gestor.tomarSeleccionBolsin(b);

    const remitos = gestor.obtenerInformacionRemito();
    const container = document.getElementById('detalle-bolsin')!;

    let html = `
        <div class="bolsin-info-bar">
            <span>Bolsín: <strong>${bolsinActual.numeroBolsin}</strong></span>
            <span>Precinto: <strong>${bolsinActual.numeroPrecinto}</strong></span>
            <span>CM Origen: <strong>${bolsinActual.cmOrigen}</strong></span>
        </div>
    `;

    if (remitos.length === 0) {
        html += '<p class="empty-msg">Sin remitos asociados</p>';
    } else {
        remitos.forEach(r => {
            html += `
                <div class="remito-card">
                    <h4>Remito N° ${r.numero}</h4>
                    <table>
                        <thead><tr><th>Tipo de Documento</th><th>Asunto</th></tr></thead>
                        <tbody>
                            ${r.documentos.map((d: string) => {
                                const [tipo, asunto] = d.split(' - ');
                                return `<tr><td>${tipo ?? ''}</td><td>${asunto ?? '-'}</td></tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        });
    }

    container.innerHTML = html;
    mostrarSeccion('step-remitos');
}

// 7 → 9: muestra resumen antes de confirmar
function irAConfirmacion() {
    if (opcionSeleccionada === null) {
        alert('Seleccione una opción de recepción.');
        return;
    }

    const etiquetas: Record<number, string> = {
        1: 'El contenido del bolsín es igual al registrado',
        2: 'No se recibe toda la documentación asociada a los remitos (A3)',
        3: 'Existe documentación que no corresponde al destino (A4)',
        4: 'La documentación se debe redirigir a otra área (A5)'
    };

    document.getElementById('resumen-confirmacion')!.innerHTML = `
        <div class="info-banner">
            <strong>Bolsín:</strong> ${bolsinActual?.numeroBolsin} &nbsp;|&nbsp;
            <strong>Precinto:</strong> ${bolsinActual?.numeroPrecinto}<br>
            <strong>Opción:</strong> ${etiquetas[opcionSeleccionada]}
        </div>
    `;

    mostrarSeccion('step-confirmacion');
}

// 10 → 11: procesa confirmación según la opción elegida
function confirmar() {
    if (opcionSeleccionada === 1) {
        // Flujo principal: recepción completa
        const exito = gestor.tomarConfirmacion();
        if (exito) {
            document.getElementById('resultado-titulo')!.textContent = 'Recepción registrada exitosamente';
            document.getElementById('resultado-estados')!.innerHTML = `
                <p class="result-line">Bolsín <strong>${bolsinActual?.numeroBolsin}</strong>:
                    <span class="tag tag-recibido">RECIBIDO EN CM DESTINO</span>
                </p>
                <p class="result-line" style="margin-top:.5rem">Remitos:
                    <span class="tag tag-recibido">RECIBIDO Y ACEPTADO</span>
                </p>
                <p class="result-line" style="margin-top:.5rem">Documentación:
                    <span class="tag tag-recibido">RECIBIDA Y ACEPTADA</span>
                </p>
            `;
            mostrarSeccion('step-resultado');
        }

    } else if (opcionSeleccionada === 2) {
        // A3: no se recibe toda la documentación → mostrar checklist
        mostrarPantallaRecepcionParcial();

    } else {
        // A4 / A5: flujos informativos
        const mensajes: Record<number, string> = {
            3: '<strong>A4 — Documentación que no corresponde al destino.</strong><br>Se deberá gestionar la redirección de la documentación a la CM correcta.',
            4: '<strong>A5 — La documentación debe redirigirse a otra área.</strong><br>Se deberá coordinar con el área de destino correspondiente.'
        };
        document.getElementById('resultado-alt-texto')!.innerHTML = `
            <div class="info-banner">${mensajes[opcionSeleccionada!]}</div>
            <p style="color:var(--muted); font-size:.85rem; margin-top:.5rem">
                La recepción no fue registrada. Realice las gestiones necesarias y vuelva a intentarlo.
            </p>
        `;
        mostrarSeccion('step-resultado-alt');
    }
}

// A3: construye checklist de documentos recibidos
function mostrarPantallaRecepcionParcial() {
    const remitos = gestor.obtenerInformacionRemito();
    let html = '';

    remitos.forEach(r => {
        html += `<div class="remito-card"><h4>Remito N° ${r.numero}</h4>`;
        r.documentos.forEach((d: string, idx: number) => {
            const [tipo, asunto] = d.split(' - ');
            html += `
                <label class="doc-check-item" id="doc-label-${r.numero}-${idx}">
                    <input type="checkbox" checked
                        data-remito="${r.numero}"
                        data-idx="${idx}"
                        onchange="toggleDocLabel(this)"
                    />
                    <span>${tipo ?? ''} — ${asunto ?? '-'}</span>
                </label>
            `;
        });
        html += '</div>';
    });

    document.getElementById('lista-docs-parcial')!.innerHTML = html;
    mostrarSeccion('step-parcial');
}

// A3: toggling visual al desmarcar un documento
(window as any).toggleDocLabel = function(cb: HTMLInputElement) {
    const label = cb.closest('.doc-check-item');
    if (!label) return;
    if (cb.checked) {
        label.classList.remove('unchecked');
    } else {
        label.classList.add('unchecked');
    }
};

// A3: registra recepción parcial y muestra resultado
function confirmarParcial() {
    const checkboxes = Array.from(
        document.querySelectorAll<HTMLInputElement>('#lista-docs-parcial input[type="checkbox"]')
    );
    const total = checkboxes.length;
    const recibidos = checkboxes.filter(cb => cb.checked).length;
    const noRecibidos = total - recibidos;

    document.getElementById('resultado-titulo')!.textContent = 'Recepción parcial registrada';
    document.getElementById('resultado-estados')!.innerHTML = `
        <p style="color:var(--muted); font-size:.82rem; margin-bottom:.75rem">
            <strong>A3 — No se recibió toda la documentación</strong>
        </p>
        <p class="result-line">Bolsín <strong>${bolsinActual?.numeroBolsin}</strong>:
            <span class="tag tag-recibido">RECIBIDO EN CM DESTINO</span>
        </p>
        <div class="resumen-parcial" style="margin-top:.75rem; text-align:left">
            <p class="result-line">
                <span class="tag tag-recibido">${recibidos} documento(s)</span> recibidos y aceptados
            </p>
            ${noRecibidos > 0 ? `
            <p class="result-line" style="margin-top:.4rem">
                <span class="tag tag-pendiente">${noRecibidos} documento(s)</span> no recibidos — quedan pendientes
            </p>` : ''}
        </div>
    `;

    mostrarSeccion('step-resultado');
}

function reiniciar() {
    opcionSeleccionada = null;
    bolsinActual = null;
    bolsinesDisponibles = [];
    document.querySelectorAll<HTMLInputElement>('input[name="opcion"]').forEach(r => r.checked = false);
    document.querySelectorAll('.opcion-item').forEach(el => el.classList.remove('selected'));
    ocultarErrorFiltro();
    mostrarSeccion('step-inicio');
}
