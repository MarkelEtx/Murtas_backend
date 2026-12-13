import { TiposMultas } from "../models/index.js"


// LISTAR TIPOS DE MULTAS
const listarTiposMultas = async () => {
    return await TiposMultas.findAll({
        attributes: [
            "id",
            "nombre",
            "descripcion",
            "importeBase",
            "activa"
        ],
        order: [["id", "ASC"]]
    });
};

// VER TIPO DE MULTA
const buscarTipoMultaPorId = async (id) => {
    return await TiposMultas.findByPk(id);
};

// CREAR TIPO DE MULTA
const crearTipoMulta = async (datos) => {
    return await TiposMultas.create({
        nombre: datos.nombre,
        descripcion: datos.descripcion,
        importeBase: datos.importeBase,
    });
};


// MODIFICAR TIPO DE MULTA
const modificarTipoMulta = async (id, datos) => {

    const tipoMulta = await TiposMultas.findByPk(id);

    if (!tipoMulta) return null;

    const camposPermitidos = [
        "nombre",
        "descripcion",
        "importeBase"
    ];

    // FILTRAR LOS DATOS RECIBIDOS PARA EVITAR
    // MODIFICACIONES DE CAMPOS NO PERMITIDOS
    const datosActualizados = {};

    camposPermitidos.forEach(campo => {
        if (datos[campo] !== undefined) {
            datosActualizados[campo] = datos[campo];
        }
    });

    // ACTUALIZAR EL REGISTRO SI HAY DATOS QUE MODIFICAR
    if (Object.keys(datosActualizados).length > 0) {
        await tipoMulta.update(datosActualizados);
    }

    return tipoMulta;
};

// CAMBIAR ESTADO DEL TIPO DE MULTA
const cambiarEstadoTipoMulta = async (id) => {
    const tipoMulta = await TiposMultas.findByPk(id);

    if (!tipoMulta) return null;

    return await tipoMulta.update({
        activa: !tipoMulta.activa
    });
};

export default {
    listarTiposMultas,
    buscarTipoMultaPorId,
    crearTipoMulta,
    modificarTipoMulta,
    cambiarEstadoTipoMulta
}