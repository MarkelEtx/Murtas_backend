import tipoMultaRepository from "../../repositories/tipoMulta.repository.js";
import historialRepository from "../../repositories/historial.repository.js";


// LISTAR TIPOS DE MULTAS
const listarTiposMultas = async (req, res) => {
    try {
        const tiposMultas = await tipoMultaRepository.listarTiposMultas();

        return res.status(200).json({
            ok: true,
            data: tiposMultas
        });

    } catch (error) {
        console.error("Error al listar tipos de multas:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al obtener los tipos de multas"
        });
    }
};

// BUSCAR MULTA POR ID
const buscarTipoMultaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de tipo de multa no válido"
            });
        }

        const tipoMulta = await tipoMultaRepository.buscarTipoMultaPorId(id);

        if (!tipoMulta) {
            return res.status(404).json({
                ok: false,
                mensaje: "Tipo de multa no encontrada"
            });
        }

        return res.status(200).json({
            ok: true,
            data: tipoMulta
        });

    } catch (error) {
        console.error("Error al buscar el tipo de multa:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al obtener el tipo de multa"
        });
    }
};

// CREAR TIPO DE MULTA
const crearTipoMulta = async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            importeBase
        } = req.body;

        // VALIDAR NOMBRE
        if (
            !nombre ||
            typeof nombre !== "string" ||
            !nombre.trim()
        ) {
            return res.status(400).json({
                ok: false,
                mensaje: "El nombre del tipo de multa es obligatorio"
            });
        }

        // VALIDAR VALOR
        if (
            importeBase === undefined ||
            importeBase === null ||
            importeBase === "" ||
            !Number.isFinite(Number(importeBase)) ||
            Number(importeBase) < 0
        ) {
            return res.status(400).json({
                ok: false,
                mensaje: "El importe de la multa debe ser un número válido y no negativo"
            });
        }

        const tipoMulta = await tipoMultaRepository.crearTipoMulta({
            nombre: nombre,
            descripcion,
            importeBase: Number(importeBase)
        });

        // DATOS DEL USUARIO QUE REALIZA LA ACCIÓN
        const usuario = req.jugador;

        // REGISTRAR HISTORIAL
        await historialRepository.registrarHistorial({
            accion: "TIPO MULTA CREADO",
            usuario: `${usuario.nombre} (Admin)`,
            usuarioAfectado: `${usuario.nombre} (Admin)`,
            entidad: "TIPO_MULTA",
            idEntidad: tipoMulta.id,
            resumen: `${usuario.nombre} (Admin) ha creado el tipo de multa ${tipoMulta.nombre} con un importe base de ${tipoMulta.importeBase} €.`
        });

        return res.status(201).json({
            ok: true,
            mensaje: "Tipo de multa creado correctamente",
            data: tipoMulta
        });

    } catch (error) {
        console.error("Error al crear tipo de multa:", error);

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                ok: false,
                mensaje: "Los datos del tipo de multa no son válidos"
            });
        }

        return res.status(500).json({
            ok: false,
            mensaje: "Error al crear el tipo de multa"
        });
    }
};


// MODIFICAR TIPO DE MULTA
const modificarTipoMulta = async (req, res) => {
    try {
        const { id } = req.params;

        // VALIDAR ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de tipo de multa no válido"
            });
        }

        const tipoMulta = await tipoMultaRepository.modificarTipoMulta(
            id,
            req.body
        );

        if (!tipoMulta) {
            return res.status(404).json({
                ok: false,
                mensaje: "Tipo de multa no encontrado"
            });
        }

        // DATOS DEL USUARIO QUE REALIZA LA ACCIÓN
        const usuario = req.jugador;

        // REGISTRAR HISTORIAL
        await historialRepository.registrarHistorial({
            accion: "TIPO MULTA MODIFICADO",
            usuario: `${usuario.nombre} (Admin)`,
            usuarioAfectado: `${usuario.nombre} (Admin)`,
            entidad: "TIPO_MULTA",
            idEntidad: tipoMulta.id,
            resumen: `${usuario.nombre} (Admin) ha modificado el tipo de multa ${tipoMulta.nombre}.`
        });

        return res.status(200).json({
            ok: true,
            mensaje: "Tipo de multa modificada correctamente",
            data: tipoMulta
        });

    } catch (error) {
        console.error("Error al modificar tipo de multa:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al modificar el tipo de multa"
        });
    }
};
// CAMBIAR ESTADO TIPO DE MULTA
const cambiarEstadoTipoMulta = async (req, res) => {
    try {
        const { id } = req.params;

        // VALIDAR ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: "ID de tipo de multa no válido"
            });
        }

        // BUSCAR TIPO DE MULTA
        const tipoMulta = await tipoMultaRepository.buscarTipoMultaPorId(id);

        if (!tipoMulta) {
            return res.status(404).json({
                ok: false,
                mensaje: "Tipo de multa no encontrado"
            });
        }

        // CAMBIAR ESTADO
        const tipoMultaActualizado =
            await tipoMultaRepository.cambiarEstadoTipoMulta(id);

        // DATOS DEL USUARIO QUE REALIZA LA ACCIÓN
        const usuario = req.jugador;

        const nuevoEstado = tipoMultaActualizado.activa
            ? "activado"
            : "desactivado";

        // REGISTRAR HISTORIAL
        await historialRepository.registrarHistorial({
            accion: `TIPO MULTA ${nuevoEstado.toUpperCase()}`,
            usuario: `${usuario.nombre} (Admin)`,
            usuarioAfectado: `${usuario.nombre} (Admin)`,
            entidad: "TIPO_MULTA",
            idEntidad: tipoMulta.id,
            resumen: `${usuario.nombre} (Admin) ha ${nuevoEstado} el tipo de multa ${tipoMulta.nombre}.`
        });

        return res.status(200).json({
            ok: true,
            mensaje: `Tipo de multa ${nuevoEstado} correctamente`,
            data: tipoMultaActualizado
        });

    } catch (error) {
        console.error("Error al cambiar el estado del tipo de multa:", error);

        return res.status(500).json({
            ok: false,
            mensaje: "Error al cambiar el estado del tipo de multa"
        });
    }
};

export default {
    listarTiposMultas,
    buscarTipoMultaPorId,
    crearTipoMulta,
    modificarTipoMulta,
    cambiarEstadoTipoMulta
}