import {Temporada } from "../models/index.js"

// LISTAR TEMPORADAS
const listarTemporadas = async () => {
    return await Temporada.findAll({
        order: [["fechaInicio", "DESC"]]
    });
};

export default {
    listarTemporadas
}