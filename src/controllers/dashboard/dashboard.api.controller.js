import dashboardRepository from "../../repositories/dashboard.repository.js";

// OBTENER DATOS DEL DASHBOARD
const obtenerDashboard = async (req, res) => {
    try {
        const dashboard = await dashboardRepository.obtenerResumen();
        const rankingDeuda = await dashboardRepository.obtenerRankingDeuda();
        const rankingMultas = await dashboardRepository.obtenerRankingMultas();

        return res.status(200).json({
            ok: true,
            data: {
                dashboard: dashboard,
                rankingDeuda: rankingDeuda,
                rankingMultas: rankingMultas
            }
        });

    } catch (error) {
        console.error("Error al obtener el dashboard:", error);

        return res.status(500).json({
            ok: false,
            message: "Error al obtener los datos del dashboard"
        });
    }
};

export default {
    obtenerDashboard
};