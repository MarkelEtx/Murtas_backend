import temporadaRepository from "../../repositories/temporada.repository.js";


// LISTAR TEMPORADAS
const listarTemporadas = async (req, res) => {
    try {
        const temporadas = await temporadaRepository.listarTemporadas();

        return res.status(200).json({
            ok: true,
            data: temporadas
        });

    } catch (error) {
        console.error("Error al listar temporadas:", error);

        return res.status(500).json({
            ok: false,
            message: "Error al obtener las temporadas"
        });
    }
};

export default {
    listarTemporadas
}