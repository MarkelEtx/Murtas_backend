import jugadorRepository from "../../repositories/jugador.repository.js";
import historialRepository from "../../repositories/historial.repository.js";



// LISTAR JUGADORES
const listarJugadores = async (req, res) => {
    try {
        const jugadores = await jugadorRepository.listarJugadores();

        return res.status(200).json({
            ok: true,
            data: jugadores
        });

    } catch (error) {
        console.error("Error al listar jugadores:", error);

        return res.status(500).json({
            ok: false,
            message: "Error al obtener los jugadores"
        });
    }
};


const buscarJugadorPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                message: "ID de jugador no válido"
            })
        }

        const jugador = await jugadorRepository.buscarJugadorPorId(id);

        if (!jugador) {
            return res.status(404).json({
                ok: false,
                message: "Jugador no encontrado"
            });
        }

        return res.status(200).json({
            ok: true,
            data: jugador
        });

    } catch (error) {
        console.error("Error al buscar jugador:", error);

        return res.status(500).json({
            ok: false,
            message: "Error al obtener el jugador"
        });
    }
}

const crearJugador = async (req, res) => {
    try {
        const { idPersona, nombre, capitan, posicion, dorsal, fechaAlta } = req.body;

        if (
            typeof nombre !== "string" ||
            !nombre.trim() ||
            !Number.isInteger(Number(posicion)) ||
            Number(posicion) <= 0 ||
            !Number.isInteger(Number(dorsal)) ||
            Number(dorsal) <= 0
        ) {
            return res.status(400).json({
                ok: false,
                message: "Nombre, posición y dorsal son obligatorios y tinene que ser validos"
            });
        }

        const jugador = await jugadorRepository.crearJugador({
            idPersona,
            nombre,
            capitan,
            posicion,
            dorsal,
            fechaAlta,
            apodo
        });

        // OBTENER USUARIO QUE REALIZA LA ACCIÓN
        const administrador = req.jugador;
        const rolUsuario = administrador.capitan ? "Admin" : "Jugador";

        // REGISTRAR HISTORIAL
        await historialRepository.registrarHistorial({
            accion: "JUGADOR CREADO",
            usuario: `${administrador.nombre} (${rolUsuario})`,
            usuarioAfectado: jugador.nombre,
            entidad: "JUGADOR",
            idEntidad: jugador.id,
            resumen: `${administrador.nombre} (${rolUsuario}) ha creado al jugador ${jugador.nombre}.`
        });

        return res.status(201).json({
            ok: true,
            message: "Jugador creado correctamente",
            data: jugador
        });

    } catch (error) {
        console.error("Error al crear jugador:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                ok: false,
                message: "La persona ya está asociada a otro jugador"
            });
        }

        if (
            error.name === "SequelizeValidationError" ||
            error.name === "SequelizeForeignKeyConstraintError"
        ) {
            return res.status(400).json({
                ok: false,
                message: "Los datos del jugador no son válidos"
            });
        }

        return res.status(500).json({
            ok: false,
            message: "Error al crear el jugador"
        });
    }
}

const cambiarEstadoJugador = async (req, res) => {
    try {
        const { id } = req.params;
        const { activo } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de jugador no válido"
            });
        }

        if (typeof activo !== "boolean") {
            return res.status(400).json({
                ok: false,
                mensaje: "El campo activo debe ser true o false"
            });
        }

        const jugador = await jugadorRepository.cambiarEstadoJugador(
            id,
            activo
        );

        if (!jugador) {
            return res.status(404).json({
                ok: false,
                mensaje: "Jugador no encontrado"
            });
        }

        // OBTENER USUARIO QUE REALIZA LA ACCIÓN
        const usuario = req.jugador;
        const rolUsuario = usuario.capitan ? "Admin" : "Jugador";

        // REGISTRAR HISTORIAL
        await historialRepository.registrarHistorial({
            accion: activo ? "JUGADOR ACTIVADO" : "JUGADOR DESACTIVADO",
            usuario: `${usuario.nombre} (${rolUsuario})`,
            usuarioAfectado: jugador.nombre,
            entidad: "JUGADOR",
            idEntidad: jugador.id,
            resumen: `${usuario.nombre} (${rolUsuario}) ha ${activo ? "activado" : "desactivado"} al jugador ${jugador.nombre}.`
        });


        return res.status(200).json({
            ok: true,
            mensaje: activo
                ? "Jugador activado correctamente"
                : "Jugador desactivado correctamente",
            data: jugador
        });

    } catch (error) {
        console.error("Error al cambiar estado:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al cambiar el estado del jugador"
        });
    }
}

// MODIFICAR JUGADOR
const modificarJugador = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de jugador no válido"
            });
        }
        const jugador = await jugadorRepository.modificarJugador(
            id,
            req.body
        );

        if (!jugador) {
            return res.status(404).json({
                ok: false,
                mensaje: "Jugador no encontrado"
            });
        }

        return res.status(200).json({
            ok: true,
            mensaje: "Jugador modificado correctamente",
            data: jugador
        });

    } catch (error) {
        console.error("Error al modificar jugador:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al modificar el jugador"
        });
    }
};

// ASOCIAR JUGADOR A PERSONA
const asociarPersona = async (req, res) => {
    try {
        const { idJugador } = req.body;
        const idPersona = req.user.id;

        if (
            !Number.isInteger(Number(idJugador)) ||
            Number(idJugador) <= 0 ||
            !Number.isInteger(Number(idPersona)) ||
            Number(idPersona) <= 0
        ) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de jugador o persona no válido"
            });
        }

        const resultado = await jugadorRepository.asociarPersona(
            idJugador,
            idPersona
        );

        if (resultado[0] === 0) {
            return res.status(409).json({
                ok: false,
                mensaje: "El jugador no está disponible para asociarse"
            });
        }

        return res.status(200).json({
            ok: true,
            mensaje: "Persona asociada al jugador correctamente"
        });

    } catch (error) {
        console.error("Error al asociar persona al jugador:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al asociar la persona al jugador"
        });
    }
};

// OBTENER JUGADORES DISPONIBLES
const obtenerJugadoresDisponibles = async (req, res) => {
    try {
        const jugadores = await jugadorRepository.obtenerJugadoresDisponibles();

        return res.status(200).json({
            ok: true,
            data: jugadores
        });

    } catch (error) {
        console.error("Error al obtener jugadores disponibles:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al obtener los jugadores disponibles"
        });
    }
};

export default {
    listarJugadores,
    buscarJugadorPorId,
    crearJugador,
    cambiarEstadoJugador,
    modificarJugador,
    asociarPersona,
    obtenerJugadoresDisponibles
}