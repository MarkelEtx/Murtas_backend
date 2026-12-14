import { MultasJugador, TiposMultas, Jugador, Temporada } from "../models/index.js"

// LISTAR TODAS LAS MULTAS
const listarMultas = async () => {
    return await MultasJugador.findAll({
        include: [{
            model: TiposMultas,
            as: "tipoMulta",
            attributes: ["nombre", "descripcion"]
        }],
        order: [["id", "ASC"]]
    });
};

// BUSCAR JUGADOR POR ID
const buscarMultaPorId = async (id) => {
    return await MultasJugador.findByPk(id, {
        include: [{
            model: TiposMultas,
            as: "tipoMulta",
            attributes: ["nombre", "descripcion"]
        },
        {
            model: Jugador,
            as: "jugador",
            attributes: ["nombre"]
        }],
    });
};

// LISTAR MIS MULTAS
const listarMisMultas = async (idJugador) => {

    // OBTENER LAS MULTAS DEL JUGADOR
    const multas = await MultasJugador.findAll({
        where: {
            idJugador: idJugador
        },
        include: [
            {
                model: TiposMultas,
                as: "tipoMulta"
            },
            {
                model: Temporada,
                as: "temporada"
            }
        ],
        order: [["fechaMulta", "DESC"]]
    });

    // EXCLUIR LAS MULTAS ANULADAS
    const multasActivas = multas.filter((multa) => multa.activa);

    // OBTENER MULTAS PENDIENTES
    const multasPendientes = multasActivas.filter(
        (multa) => !multa.pagada
    );

    // OBTENER MULTAS PAGADAS
    const multasPagadas = multasActivas.filter(
        (multa) => multa.pagada
    );

    // CALCULAR EL IMPORTE DE LAS MULTAS PENDIENTES
    const deudaPendiente = multasPendientes.reduce(
        (total, multa) => total + Number(multa.importe),
        0
    );

    // CALCULAR EL IMPORTE DE LAS MULTAS PAGADAS
    const totalPagado = multasPagadas.reduce(
        (total, multa) => total + Number(multa.importe),
        0
    );

    // CALCULAR EL IMPORTE TOTAL
    const importeTotal = deudaPendiente + totalPagado;

    // DEVOLVER MULTAS Y RESUMEN
    return {
        resumen: {
            totalMultas: multasActivas.length,
            multasPendientes: multasPendientes.length,
            multasPagadas: multasPagadas.length,
            deudaPendiente: Number(deudaPendiente.toFixed(2)),
            totalPagado: Number(totalPagado.toFixed(2)),
            importeTotal: Number(importeTotal.toFixed(2))
        },
        multas
    };
};

// CREAR MULTA
const crearMulta = async (datos) => {
    return await MultasJugador.create({
        idJugador: datos.idJugador,
        idTipoMulta: datos.idTipoMulta,
        idTemporada: datos.idTemporada,
        fechaMulta: datos.fechaMulta,
        importe: datos.importe,
        observaciones: datos.observacion,
        pagada: false,
        activa: true
    });
};


// MODIFICAR MULTA
const modificarMulta = async (id, datos) => {
    const multa = await MultasJugador.findByPk(id);

    if (!multa) return null;

    const camposPermitidos = [
        "idJugador",
        "idTipoMulta",
        "idTemporada",
        "fechaMulta",
        "importe",
        "observaciones"
    ];

    const datosActualizados = {};

    camposPermitidos.forEach(campo => {
        if (datos[campo] !== undefined) {
            datosActualizados[campo] = datos[campo];
        }
    });

    await multa.update(datosActualizados);

    return multa;
};

// REGISTRAR PAGO DE MULTA
const pagarMulta = async (id) => {
    return await MultasJugador.update(
        { pagada: true },
        { where: { id: id } }
    );
};

// ANULAR MULTA
const anularMulta = async (id) => {
    const multa = await MultasJugador.findByPk(id);

    if (!multa) return null;

    await multa.update({
        activa: false
    });

    return multa;
};

// OBTENER MULTAS CON FILTROS
const obtenerMultasFiltradas = async (filtros = {}) => {

    const where = {
        activa: true
    };

    if (filtros.idTemporada !== undefined) {
        where.idTemporada = filtros.idTemporada;
    }

    if (filtros.idJugador !== undefined) {
        where.idJugador = filtros.idJugador;
    }

    return await MultasJugador.findAll({
        where,
        include: [
            {
                model: Jugador,
                as: "jugador",
                attributes: ["id", "nombre", "apodo", "dorsal"]
            },
            {
                model: TiposMultas,
                as: "tipoMulta"
            },
            {
                model: Temporada,
                as: "temporada"
            }
        ],
        order: [["fechaMulta", "DESC"]]
    });
}

export default {
    listarMultas,
    buscarMultaPorId,
    listarMisMultas,
    crearMulta,
    modificarMulta,
    pagarMulta,
    anularMulta,
    obtenerMultasFiltradas
}