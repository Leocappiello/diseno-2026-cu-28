"use strict";
(() => {
  // src/persistance/bolsines.json
  var bolsines_default = [
    {
      fecha: "2026-01-15",
      numeroBolsin: "BOL001",
      numeroPrecinto: "PREC001",
      peso: 25.5,
      comisionMedica: {
        codigo: "CM001",
        nombre: "OSDE",
        direccion: "Av. Santa Fe 1234, Buenos Aires",
        email: "contacto@osde.com",
        telefono: "+54 11 4000-0000"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-15T08:00:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-15",
          numero: 1001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Solicitud de cobertura m\xE9dica",
                fechaPase: "2026-01-14",
                numero: "DOC001",
                tipoDocumento: { nombre: "Solicitud" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-14T10:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            },
            {
              areaCMCDestino: "\xC1rea Administrativa",
              documentacion: {
                asunto: "Autorizaci\xF3n de pr\xE1ctica",
                fechaPase: "2026-01-14",
                numero: "DOC002",
                tipoDocumento: { nombre: "Autorizaci\xF3n" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-14T11:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        },
        {
          fecha: "2026-01-15",
          numero: 1002,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Informe de auditor\xEDa",
                fechaPase: "2026-01-14",
                numero: "DOC003",
                tipoDocumento: { nombre: "Informe" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-14T12:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-16",
      numeroBolsin: "BOL002",
      numeroPrecinto: "PREC002",
      peso: 30,
      comisionMedica: {
        codigo: "CM002",
        nombre: "IOMA",
        direccion: "Calle 50 567, La Plata",
        email: "info@ioma.gba.gov.ar",
        telefono: "+54 221 4224-4224"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-16T08:30:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-16",
          numero: 2001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Derivaci\xF3n a especialista",
                fechaPase: "2026-01-15",
                numero: "DOC004",
                tipoDocumento: { nombre: "Derivaci\xF3n" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-15T09:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-17",
      numeroBolsin: "BOL003",
      numeroPrecinto: "PREC003",
      peso: 28.3,
      comisionMedica: {
        codigo: "CM003",
        nombre: "PAMI",
        direccion: "Paseo Col\xF3n 901, Buenos Aires",
        email: "consultas@pami.org.ar",
        telefono: "+54 11 6349-4000"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-17T09:00:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-17",
          numero: 3001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea Administrativa",
              documentacion: {
                asunto: "Solicitud de reintegro",
                fechaPase: "2026-01-16",
                numero: "DOC005",
                tipoDocumento: { nombre: "Solicitud" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-16T10:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-18",
      numeroBolsin: "BOL004",
      numeroPrecinto: "PREC004",
      peso: 32.7,
      comisionMedica: {
        codigo: "CM001",
        nombre: "OSDE",
        direccion: "Av. Santa Fe 1234, Buenos Aires",
        email: "contacto@osde.com",
        telefono: "+54 11 4000-0000"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-18T07:30:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-18",
          numero: 4001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Historia cl\xEDnica",
                fechaPase: "2026-01-17",
                numero: "DOC006",
                tipoDocumento: { nombre: "Historia Cl\xEDnica" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-17T08:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-19",
      numeroBolsin: "BOL005",
      numeroPrecinto: "PREC005",
      peso: 26.2,
      comisionMedica: {
        codigo: "CM002",
        nombre: "IOMA",
        direccion: "Calle 50 567, La Plata",
        email: "info@ioma.gba.gov.ar",
        telefono: "+54 221 4224-4224"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-19T08:15:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-19",
          numero: 5001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Orden de internaci\xF3n",
                fechaPase: "2026-01-18",
                numero: "DOC007",
                tipoDocumento: { nombre: "Orden" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-18T09:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-20",
      numeroBolsin: "BOL006",
      numeroPrecinto: "PREC006",
      peso: 31.5,
      comisionMedica: {
        codigo: "CM003",
        nombre: "PAMI",
        direccion: "Paseo Col\xF3n 901, Buenos Aires",
        email: "consultas@pami.org.ar",
        telefono: "+54 11 6349-4000"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-20T09:00:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-20",
          numero: 6001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea Administrativa",
              documentacion: {
                asunto: "Certificado m\xE9dico",
                fechaPase: "2026-01-19",
                numero: "DOC008",
                tipoDocumento: { nombre: "Certificado" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-19T10:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-21",
      numeroBolsin: "BOL007",
      numeroPrecinto: "PREC007",
      peso: 29.8,
      comisionMedica: {
        codigo: "CM001",
        nombre: "OSDE",
        direccion: "Av. Santa Fe 1234, Buenos Aires",
        email: "contacto@osde.com",
        telefono: "+54 11 4000-0000"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-21T08:45:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-21",
          numero: 7001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea M\xE9dica",
              documentacion: {
                asunto: "Receta m\xE9dica",
                fechaPase: "2026-01-20",
                numero: "DOC009",
                tipoDocumento: { nombre: "Receta" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-20T11:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    },
    {
      fecha: "2026-01-22",
      numeroBolsin: "BOL008",
      numeroPrecinto: "PREC008",
      peso: 27.4,
      comisionMedica: {
        codigo: "CM002",
        nombre: "IOMA",
        direccion: "Calle 50 567, La Plata",
        email: "info@ioma.gba.gov.ar",
        telefono: "+54 221 4224-4224"
      },
      cambioEstadoBolsin: [
        {
          fechaHoraInicio: "2026-01-22T07:00:00",
          fechaHoraFin: "",
          estado: { nombre: "ENVIADO" }
        }
      ],
      remitos: [
        {
          fecha: "2026-01-22",
          numero: 8001,
          estado: { nombre: "ENVIADO" },
          detallesRemito: [
            {
              areaCMCDestino: "\xC1rea Administrativa",
              documentacion: {
                asunto: "Presupuesto de internaci\xF3n",
                fechaPase: "2026-01-21",
                numero: "DOC010",
                tipoDocumento: { nombre: "Presupuesto" },
                cambioEstado: {
                  fechaHoraInicio: "2026-01-21T09:00:00",
                  fechaHoraFin: "",
                  estado: { nombre: "ENVIADO" }
                }
              }
            }
          ]
        }
      ]
    }
  ];

  // src/entities/cambioEstadoBolsin.ts
  var CambioEstadoBolsin = class {
    fechaHoraInicio;
    fechaHoraFin;
    estado;
    constructor(fechaHoraInicio, fechaHoraFin, estado) {
      this.fechaHoraInicio = fechaHoraInicio;
      this.fechaHoraFin = fechaHoraFin;
      this.estado = estado;
    }
    setFechaHoraFin(fechaHoraFin) {
      this.fechaHoraFin = fechaHoraFin;
    }
    sosActual() {
      return !this.fechaHoraFin;
    }
    sosEnviado() {
      return this.estado.esEnviado();
    }
  };

  // src/entities/cambioEstadoDocumentacion.ts
  var CambioEstadoDocumentacion = class {
    fechaHoraInicio;
    fechaHoraFin;
    estado;
    constructor(fechaHoraInicio, fechaHoraFin, estado) {
      this.fechaHoraInicio = fechaHoraInicio;
      this.fechaHoraFin = fechaHoraFin;
      this.estado = estado;
    }
    setFechaHoraFin(fechaHoraFin) {
      this.fechaHoraFin = fechaHoraFin;
    }
    sosActual() {
      return !this.fechaHoraFin;
    }
  };

  // src/entities/estado.ts
  var Estado = class {
    nombre;
    constructor(nombre) {
      this.nombre = nombre;
    }
    esEnviado() {
      return this.nombre === "ENVIADO";
    }
    esRecibidoEnCMDestino() {
      return this.nombre === "RECIBIDO_EN_CM_DESTINO";
    }
    esRecibidoYAceptado() {
      return this.nombre === "RECIBIDO_Y_ACEPTADO";
    }
    esRecibidaYAceptada() {
      return this.nombre === "RECIBIDA_Y_ACEPTADA";
    }
    getNombre() {
      return this.nombre;
    }
  };

  // src/entities/comisionMedica.ts
  var ComisionMedica = class {
    codigo;
    nombre;
    direccion;
    email;
    telefono;
    constructor(codigo, nombre, direccion, email, telefono) {
      this.codigo = codigo;
      this.nombre = nombre;
      this.direccion = direccion;
      this.email = email;
      this.telefono = telefono;
    }
    getCodigo() {
      return this.codigo;
    }
    getNombre() {
      return this.nombre;
    }
    getDireccion() {
      return this.direccion;
    }
    getEmail() {
      return this.email;
    }
    getTelefono() {
      return this.telefono;
    }
  };

  // src/entities/remito.ts
  var Remito = class {
    fecha;
    numero;
    detalleRemito;
    estado;
    constructor(fecha, numero, detalleRemito, estado) {
      this.fecha = fecha;
      this.numero = numero;
      this.detalleRemito = detalleRemito;
      this.estado = estado;
    }
    getNumero() {
      return this.numero;
    }
    setEstado(estado) {
      this.estado = estado;
    }
    actualizarEstadoDoc(estado, fechaHoraActual) {
      for (const detalle of this.detalleRemito) {
        detalle.aceptarDocumentacion(estado, fechaHoraActual);
      }
    }
    mostrarInformacionRemito() {
      return this.detalleRemito.map((d) => d.mostrarDocumentacion());
    }
  };

  // src/entities/detalleRemito.ts
  var DetalleRemito = class {
    areaCMCDestino;
    documentacion;
    constructor(areaCMCDestino, documentacion) {
      this.areaCMCDestino = areaCMCDestino;
      this.documentacion = documentacion;
    }
    aceptarDocumentacion(estado, fechaHoraActual) {
      this.documentacion.aceptar(estado, fechaHoraActual);
    }
    getDocumentacion() {
      return this.documentacion;
    }
    mostrarDocumentacion() {
      return `${this.documentacion.mostrarTipoDocumentacion()} - ${this.documentacion.getAsunto()}`;
    }
  };

  // src/entities/documentacion.ts
  var Documentacion = class {
    asunto;
    fechaPase;
    numero;
    tipoDocumento;
    cambiosEstado;
    constructor(asunto, fechaPase, numero, tipoDocumento, cambiosEstado = []) {
      this.asunto = asunto;
      this.fechaPase = fechaPase;
      this.numero = numero;
      this.tipoDocumento = tipoDocumento;
      this.cambiosEstado = cambiosEstado;
    }
    getAsunto() {
      return this.asunto;
    }
    mostrarTipoDocumentacion() {
      return this.tipoDocumento.getNombre();
    }
    aceptar(estado, fechaHoraActual) {
      const actual = this.cambiosEstado.find((ce) => ce.sosActual());
      actual?.setFechaHoraFin(fechaHoraActual);
      this.cambiosEstado.push(new CambioEstadoDocumentacion(fechaHoraActual, "", estado));
    }
  };

  // src/entities/tipoDocumento.ts
  var TipoDocumento = class {
    nombre;
    constructor(nombre) {
      this.nombre = nombre;
    }
    getNombre() {
      return this.nombre;
    }
  };

  // src/entities/bolsin.ts
  var Bolsin = class _Bolsin {
    fecha;
    numeroBolsin;
    numeroPrecinto;
    peso;
    comisionMedica;
    cambioEstadoBolsin;
    remitos;
    constructor(fecha, numeroBolsin, numeroPrecinto, peso, comisionMedica, cambioEstadoBolsin, remitos) {
      this.fecha = fecha;
      this.numeroBolsin = numeroBolsin;
      this.numeroPrecinto = numeroPrecinto;
      this.peso = peso;
      this.comisionMedica = comisionMedica;
      this.cambioEstadoBolsin = cambioEstadoBolsin;
      this.remitos = remitos;
    }
    getNroPrecinto() {
      return this.numeroPrecinto;
    }
    getNumerobolsin() {
      return this.numeroBolsin;
    }
    sosEnviado() {
      const actual = this.cambioEstadoBolsin.find((ce) => ce.sosActual());
      return actual?.sosEnviado() ?? false;
    }
    esTuCMOrigen(cmNombre) {
      if (cmNombre === this.comisionMedica.getNombre()) {
        return this.mostrarDatos();
      }
      return false;
    }
    mostrarDatos() {
      return true;
    }
    getCMOrigenNombre() {
      return this.comisionMedica.getNombre();
    }
    obtenerInformacionRemito() {
      return this.remitos.map((remito) => ({
        numero: remito.getNumero(),
        documentos: remito.mostrarInformacionRemito()
      }));
    }
    crearCEBolsin(estadoBolsin, estadoRemito, estadoDoc, fechaHoraActual) {
      const actual = this.cambioEstadoBolsin.find((ce) => ce.sosActual());
      actual?.setFechaHoraFin(fechaHoraActual);
      this.cambioEstadoBolsin.push(new CambioEstadoBolsin(fechaHoraActual, "", estadoBolsin));
      for (const remito of this.remitos) {
        remito.setEstado(estadoRemito);
        remito.actualizarEstadoDoc(estadoDoc, fechaHoraActual);
      }
    }
    static obtenerTodos() {
      return bolsines_default.map(
        (b) => new _Bolsin(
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
          b.cambioEstadoBolsin.map(
            (ce) => new CambioEstadoBolsin(
              ce.fechaHoraInicio,
              ce.fechaHoraFin,
              new Estado(ce.estado.nombre)
            )
          ),
          b.remitos.map(
            (r) => new Remito(
              r.fecha,
              r.numero,
              r.detallesRemito.map(
                (d) => new DetalleRemito(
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
  };

  // src/analysis/gestorRegistrarRecepcion.ts
  var GestorRegistrarRecepcion = class {
    activa;
    cmOrigen;
    filtrados;
    bolsinSeleccionado;
    constructor(activa) {
      this.activa = activa;
      this.cmOrigen = null;
      this.filtrados = [];
      this.bolsinSeleccionado = null;
    }
    // 3-4: obtiene CM del usuario logueado y la almacena
    registrarRecepcion() {
      this.cmOrigen = this.buscarCMUsuarioLogeado();
      return this.cmOrigen;
    }
    getCMOrigen() {
      return this.cmOrigen;
    }
    buscarCMUsuarioLogeado() {
      return this.activa.buscarUsuarioLog();
    }
    // 12-15: busca todos los bolsines enviados para la CM del usuario
    buscarBolsines() {
      this.filtrados = Bolsin.obtenerTodos().filter((b) => b.sosEnviado() && b.esTuCMOrigen(this.cmOrigen));
      return this.filtrados;
    }
    // 19: EB selecciona un bolsín del listado
    tomarSeleccionBolsin(bolsin) {
      this.bolsinSeleccionado = bolsin;
    }
    // 20-25: obtiene remitos y documentación del bolsín seleccionado
    obtenerInformacionRemito() {
      return this.bolsinSeleccionado?.obtenerInformacionRemito() ?? [];
    }
    // 33-45: confirma y actualiza estados (flujo opción 1)
    tomarConfirmacion() {
      if (!this.bolsinSeleccionado) return false;
      const fechaHora = (/* @__PURE__ */ new Date()).toISOString();
      this.bolsinSeleccionado.crearCEBolsin(
        new Estado("RECIBIDO_EN_CM_DESTINO"),
        new Estado("RECIBIDO_Y_ACEPTADO"),
        new Estado("RECIBIDA_Y_ACEPTADA"),
        fechaHora
      );
      return true;
    }
  };

  // src/entities/sesion.ts
  var Sesion = class {
    usuario;
    constructor(usuario) {
      this.usuario = usuario;
    }
    buscarUsuarioLog() {
      return this.usuario.obtenerEmpleado();
    }
  };

  // src/entities/usuario.ts
  var Usuario = class {
    empleado;
    constructor(empleado) {
      this.empleado = empleado;
    }
    obtenerEmpleado() {
      return this.empleado.obtenerCM();
    }
  };

  // src/persistance/empleados.json
  var empleados_default = [
    {
      nombre: "Juan",
      apellido: "Garc\xEDa L\xF3pez",
      email: "juan.garcia@empresa.com",
      comisionMedica: {
        codigo: "CM001",
        nombre: "OSDE",
        direccion: "Av. Santa Fe 1234, Buenos Aires",
        email: "contacto@osde.com",
        telefono: "+54 11 4000-0000"
      }
    },
    {
      nombre: "Mar\xEDa",
      apellido: "Rodr\xEDguez Mart\xEDnez",
      email: "maria.rodriguez@empresa.com",
      comisionMedica: {
        codigo: "CM002",
        nombre: "IOMA",
        direccion: "Calle 50 567, La Plata",
        email: "info@ioma.gba.gov.ar",
        telefono: "+54 221 4224-4224"
      }
    },
    {
      nombre: "Carlos",
      apellido: "Fern\xE1ndez Silva",
      email: "carlos.fernandez@empresa.com",
      comisionMedica: {
        codigo: "CM003",
        nombre: "PAMI",
        direccion: "Paseo Col\xF3n 901, Buenos Aires",
        email: "consultas@pami.org.ar",
        telefono: "+54 11 6349-4000"
      }
    },
    {
      nombre: "Ana",
      apellido: "P\xE9rez Gonz\xE1lez",
      email: "ana.perez@empresa.com",
      comisionMedica: {
        codigo: "CM001",
        nombre: "OSDE",
        direccion: "Av. Santa Fe 1234, Buenos Aires",
        email: "contacto@osde.com",
        telefono: "+54 11 4000-0000"
      }
    }
  ];

  // src/entities/empleado.ts
  var Empleado = class {
    comisionMedica;
    empleados;
    constructor(comisionMedica) {
      this.comisionMedica = comisionMedica;
      this.empleados = empleados_default;
    }
    obtenerCM() {
      const nombreCM = this.comisionMedica.getNombre();
      for (const empleado of this.empleados) {
        if (this.esTuCM(empleado.comisionMedica.nombre, nombreCM)) {
          console.log(`Empleado encontrado: ${empleado.nombre} ${empleado.apellido}`);
          return this.mostrarCM(empleado.comisionMedica.nombre);
        }
      }
      return null;
    }
    esTuCM(nombreCM, nombreBuscado) {
      return nombreCM === nombreBuscado;
    }
    mostrarCM(cm) {
      return cm;
    }
  };

  // src/web/main.ts
  var cmSimulada = new ComisionMedica("CM001", "OSDE", "Av. Santa Fe 1234, Buenos Aires", "contacto@osde.com", "+54 11 4000-0000");
  var sesionActiva = new Sesion(new Usuario(new Empleado(cmSimulada)));
  var gestor = new GestorRegistrarRecepcion(sesionActiva);
  var opcionSeleccionada = null;
  var bolsinActual = null;
  var bolsinesDisponibles = [];
  function mostrarSeccion(id) {
    document.querySelectorAll("section[data-step]").forEach((s) => s.classList.add("hidden"));
    document.getElementById(id)?.classList.remove("hidden");
  }
  function renderBolsines(bolsines) {
    const tbody = document.getElementById("tbody-bolsines");
    tbody.innerHTML = "";
    ocultarErrorFiltro();
    if (bolsines.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-msg">No hay bolsines disponibles</td></tr>';
      return;
    }
    bolsines.forEach((b) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
            <td><strong>${b.getNumerobolsin()}</strong></td>
            <td>${b.getNroPrecinto()}</td>
            <td>${b.getCMOrigenNombre()}</td>
            <td><span class="tag tag-enviado">ENVIADO</span></td>
        `;
      tr.addEventListener("click", () => seleccionarBolsin(b, tr));
      tbody.appendChild(tr);
    });
  }
  function mostrarErrorFiltro(msg) {
    const el = document.getElementById("error-filtro");
    el.textContent = msg;
    el.classList.add("visible");
    document.getElementById("tbody-bolsines").innerHTML = '<tr><td colspan="4" class="empty-msg">\u2014</td></tr>';
  }
  function ocultarErrorFiltro() {
    document.getElementById("error-filtro").classList.remove("visible");
  }
  window.addEventListener("DOMContentLoaded", () => {
    const cm = gestor.registrarRecepcion();
    document.getElementById("cm-usuario").textContent = cm ?? "\u2014";
    document.getElementById("cm-filtro").textContent = cm ?? "\u2014";
    document.getElementById("btn-iniciar").addEventListener("click", iniciarRecepcion);
    document.getElementById("btn-ver-opciones").addEventListener("click", () => mostrarSeccion("step-opciones"));
    document.querySelectorAll('input[name="opcion"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.querySelectorAll(".opcion-item").forEach((el) => el.classList.remove("selected"));
        radio.closest(".opcion-item")?.classList.add("selected");
        opcionSeleccionada = parseInt(radio.value);
      });
    });
    document.getElementById("btn-ir-confirmacion").addEventListener("click", irAConfirmacion);
    document.getElementById("btn-confirmar").addEventListener("click", confirmar);
    document.getElementById("btn-cancelar").addEventListener("click", () => {
      mostrarSeccion("step-opciones");
    });
    document.getElementById("btn-filtrar").addEventListener("click", aplicarFiltro);
    document.getElementById("btn-limpiar-filtro").addEventListener("click", () => {
      document.getElementById("filtro-precinto").value = "";
      document.getElementById("filtro-cm").value = "";
      ocultarErrorFiltro();
      renderBolsines(bolsinesDisponibles);
    });
    document.getElementById("btn-confirmar-parcial").addEventListener("click", confirmarParcial);
    document.getElementById("btn-cancelar-parcial").addEventListener("click", () => mostrarSeccion("step-opciones"));
    document.getElementById("btn-volver-inicio").addEventListener("click", reiniciar);
    document.getElementById("btn-volver-bolsines").addEventListener("click", () => mostrarSeccion("step-bolsines"));
    document.getElementById("btn-volver-remitos").addEventListener("click", () => mostrarSeccion("step-remitos"));
    document.getElementById("btn-nueva-recepcion").addEventListener("click", reiniciar);
    document.getElementById("btn-nueva-recepcion-alt").addEventListener("click", reiniciar);
  });
  function iniciarRecepcion() {
    bolsinesDisponibles = gestor.buscarBolsines();
    document.getElementById("filtro-precinto").value = "";
    document.getElementById("filtro-cm").value = "";
    renderBolsines(bolsinesDisponibles);
    mostrarSeccion("step-bolsines");
  }
  function aplicarFiltro() {
    const filtroPrecinto = document.getElementById("filtro-precinto").value.trim().toLowerCase();
    const filtroCM = document.getElementById("filtro-cm").value.trim().toLowerCase();
    let resultado = bolsinesDisponibles;
    if (filtroPrecinto) {
      resultado = resultado.filter((b) => b.getNroPrecinto().toLowerCase().includes(filtroPrecinto));
      if (resultado.length === 0) {
        mostrarErrorFiltro("A1 \u2014 No se encontr\xF3 bols\xEDn con el n\xFAmero de precinto ingresado.");
        return;
      }
    }
    if (filtroCM) {
      resultado = resultado.filter((b) => b.getCMOrigenNombre().toLowerCase().includes(filtroCM));
      if (resultado.length === 0) {
        mostrarErrorFiltro("A2 \u2014 No se encontr\xF3 bols\xEDn con la CM de origen ingresada.");
        return;
      }
    }
    ocultarErrorFiltro();
    renderBolsines(resultado);
  }
  function seleccionarBolsin(b, tr) {
    document.querySelectorAll("#tbody-bolsines tr").forEach((r) => r.classList.remove("selected"));
    tr.classList.add("selected");
    bolsinActual = {
      numeroBolsin: b.getNumerobolsin(),
      numeroPrecinto: b.getNroPrecinto(),
      cmOrigen: b.getCMOrigenNombre(),
      objeto: b
    };
    gestor.tomarSeleccionBolsin(b);
    const remitos = gestor.obtenerInformacionRemito();
    const container = document.getElementById("detalle-bolsin");
    let html = `
        <div class="bolsin-info-bar">
            <span>Bols\xEDn: <strong>${bolsinActual.numeroBolsin}</strong></span>
            <span>Precinto: <strong>${bolsinActual.numeroPrecinto}</strong></span>
            <span>CM Origen: <strong>${bolsinActual.cmOrigen}</strong></span>
        </div>
    `;
    if (remitos.length === 0) {
      html += '<p class="empty-msg">Sin remitos asociados</p>';
    } else {
      remitos.forEach((r) => {
        html += `
                <div class="remito-card">
                    <h4>Remito N\xB0 ${r.numero}</h4>
                    <table>
                        <thead><tr><th>Tipo de Documento</th><th>Asunto</th></tr></thead>
                        <tbody>
                            ${r.documentos.map((d) => {
          const [tipo, asunto] = d.split(" - ");
          return `<tr><td>${tipo ?? ""}</td><td>${asunto ?? "-"}</td></tr>`;
        }).join("")}
                        </tbody>
                    </table>
                </div>
            `;
      });
    }
    container.innerHTML = html;
    mostrarSeccion("step-remitos");
  }
  function irAConfirmacion() {
    if (opcionSeleccionada === null) {
      alert("Seleccione una opci\xF3n de recepci\xF3n.");
      return;
    }
    const etiquetas = {
      1: "El contenido del bols\xEDn es igual al registrado",
      2: "No se recibe toda la documentaci\xF3n asociada a los remitos (A3)",
      3: "Existe documentaci\xF3n que no corresponde al destino (A4)",
      4: "La documentaci\xF3n se debe redirigir a otra \xE1rea (A5)"
    };
    document.getElementById("resumen-confirmacion").innerHTML = `
        <div class="info-banner">
            <strong>Bols\xEDn:</strong> ${bolsinActual?.numeroBolsin} &nbsp;|&nbsp;
            <strong>Precinto:</strong> ${bolsinActual?.numeroPrecinto}<br>
            <strong>Opci\xF3n:</strong> ${etiquetas[opcionSeleccionada]}
        </div>
    `;
    mostrarSeccion("step-confirmacion");
  }
  function confirmar() {
    if (opcionSeleccionada === 1) {
      const exito = gestor.tomarConfirmacion();
      if (exito) {
        document.getElementById("resultado-titulo").textContent = "Recepci\xF3n registrada exitosamente";
        document.getElementById("resultado-estados").innerHTML = `
                <p class="result-line">Bols\xEDn <strong>${bolsinActual?.numeroBolsin}</strong>:
                    <span class="tag tag-recibido">RECIBIDO EN CM DESTINO</span>
                </p>
                <p class="result-line" style="margin-top:.5rem">Remitos:
                    <span class="tag tag-recibido">RECIBIDO Y ACEPTADO</span>
                </p>
                <p class="result-line" style="margin-top:.5rem">Documentaci\xF3n:
                    <span class="tag tag-recibido">RECIBIDA Y ACEPTADA</span>
                </p>
            `;
        mostrarSeccion("step-resultado");
      }
    } else if (opcionSeleccionada === 2) {
      mostrarPantallaRecepcionParcial();
    } else {
      const mensajes = {
        3: "<strong>A4 \u2014 Documentaci\xF3n que no corresponde al destino.</strong><br>Se deber\xE1 gestionar la redirecci\xF3n de la documentaci\xF3n a la CM correcta.",
        4: "<strong>A5 \u2014 La documentaci\xF3n debe redirigirse a otra \xE1rea.</strong><br>Se deber\xE1 coordinar con el \xE1rea de destino correspondiente."
      };
      document.getElementById("resultado-alt-texto").innerHTML = `
            <div class="info-banner">${mensajes[opcionSeleccionada]}</div>
            <p style="color:var(--muted); font-size:.85rem; margin-top:.5rem">
                La recepci\xF3n no fue registrada. Realice las gestiones necesarias y vuelva a intentarlo.
            </p>
        `;
      mostrarSeccion("step-resultado-alt");
    }
  }
  function mostrarPantallaRecepcionParcial() {
    const remitos = gestor.obtenerInformacionRemito();
    let html = "";
    remitos.forEach((r) => {
      html += `<div class="remito-card"><h4>Remito N\xB0 ${r.numero}</h4>`;
      r.documentos.forEach((d, idx) => {
        const [tipo, asunto] = d.split(" - ");
        html += `
                <label class="doc-check-item" id="doc-label-${r.numero}-${idx}">
                    <input type="checkbox" checked
                        data-remito="${r.numero}"
                        data-idx="${idx}"
                        onchange="toggleDocLabel(this)"
                    />
                    <span>${tipo ?? ""} \u2014 ${asunto ?? "-"}</span>
                </label>
            `;
      });
      html += "</div>";
    });
    document.getElementById("lista-docs-parcial").innerHTML = html;
    mostrarSeccion("step-parcial");
  }
  window.toggleDocLabel = function(cb) {
    const label = cb.closest(".doc-check-item");
    if (!label) return;
    if (cb.checked) {
      label.classList.remove("unchecked");
    } else {
      label.classList.add("unchecked");
    }
  };
  function confirmarParcial() {
    const checkboxes = Array.from(
      document.querySelectorAll('#lista-docs-parcial input[type="checkbox"]')
    );
    const total = checkboxes.length;
    const recibidos = checkboxes.filter((cb) => cb.checked).length;
    const noRecibidos = total - recibidos;
    document.getElementById("resultado-titulo").textContent = "Recepci\xF3n parcial registrada";
    document.getElementById("resultado-estados").innerHTML = `
        <p style="color:var(--muted); font-size:.82rem; margin-bottom:.75rem">
            <strong>A3 \u2014 No se recibi\xF3 toda la documentaci\xF3n</strong>
        </p>
        <p class="result-line">Bols\xEDn <strong>${bolsinActual?.numeroBolsin}</strong>:
            <span class="tag tag-recibido">RECIBIDO EN CM DESTINO</span>
        </p>
        <div class="resumen-parcial" style="margin-top:.75rem; text-align:left">
            <p class="result-line">
                <span class="tag tag-recibido">${recibidos} documento(s)</span> recibidos y aceptados
            </p>
            ${noRecibidos > 0 ? `
            <p class="result-line" style="margin-top:.4rem">
                <span class="tag tag-pendiente">${noRecibidos} documento(s)</span> no recibidos \u2014 quedan pendientes
            </p>` : ""}
        </div>
    `;
    mostrarSeccion("step-resultado");
  }
  function reiniciar() {
    opcionSeleccionada = null;
    bolsinActual = null;
    bolsinesDisponibles = [];
    document.querySelectorAll('input[name="opcion"]').forEach((r) => r.checked = false);
    document.querySelectorAll(".opcion-item").forEach((el) => el.classList.remove("selected"));
    ocultarErrorFiltro();
    mostrarSeccion("step-inicio");
  }
})();
