import { Jugador, MultasJugador } from "../models/index.js"

const listarJugadores = async () => {
    return await Jugador.findAll({
        order: [["id", "ASC"]]
    });
};

// BUSCAR JUGADOR POR ID
const buscarJugadorPorId = async (id) => {
    return await Jugador.findByPk(id);
};

// CREAR JUGADOR
const crearJugador = async (datos) => {
    return await Jugador.create({
        idPersona: datos.idPersona || null,
        nombre: datos.nombre,
        capitan: datos.capitan ?? false,
        posicion: datos.posicion,
        dorsal: datos.dorsal,
        fechaAlta: datos.fechaAlta || null,
        activo: true,
        apodo: datos.apodo || null
    });
};


// ACTIVAR / DESACTIVAR JUGADOR
const cambiarEstadoJugador = async (id, activo) => {
    const jugador = await Jugador.findByPk(id);

    if (!jugador) return null;

    await jugador.update({
        activo: activo
    });

    return jugador;
};

// MODIFICAR JUGADOR
const modificarJugador = async (id, datos) => {
    const jugador = await Jugador.findByPk(id);

    if (!jugador) return null;

    const camposPermitidos = [
        "idPersona",
        "nombre",
        "capitan",
        "posicion",
        "dorsal",
        "fechaAlta",
        "apodo"
    ];

    const datosActualizados = {};

    camposPermitidos.forEach(campo => {//modificamos los campos permitidos en campospermitios
        if (datos[campo] !== undefined) {
            datosActualizados[campo] = datos[campo];
        }
    });
    await jugador.update(datosActualizados);

    return jugador;
};

//NO TIENE ENDPOINT ES SOLO PARA EL MIDDLEARE
const buscarPorIdPersona = async (idPersona) => {
    return await Jugador.findOne({
        where: { idPersona: idPersona }
    });
};

// ASOCIAR JUGADOR A PERSONA
const asociarPersona = async (idJugador, idPersona) => {
    return await Jugador.update(
        {
            idPersona: idPersona
        },
        {
            where: {
                id: idJugador,
                idPersona: null
            }
        }
    );
};

// OBTENER JUGADORES DISPONIBLES
const obtenerJugadoresDisponibles = async () => {
    return await Jugador.findAll({
        where: {
            idPersona: null
        },
        attributes: [
            "id",
            "nombre",
            "dorsal",
            "posicion",
            "capitan",
            "activo"
        ],
        order: [["nombre", "ASC"]]
    });
};

export default {
    listarJugadores,
    buscarJugadorPorId,
    crearJugador,
    cambiarEstadoJugador,
    modificarJugador,
    buscarPorIdPersona,
    asociarPersona,
    obtenerJugadoresDisponibles

}