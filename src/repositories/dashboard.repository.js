import MultasJugador from "../models/multasJugador.model.js";
import Jugador from "../models/jugador.model.js";

// OBTENER RESUMEN ECONÓMICO
const obtenerResumen = async () => {
    const multas = await MultasJugador.findAll({
        where: {
            activa: true
        }
    });

    const multasPendientes = multas.filter((multa) => !multa.pagada);
    const multasPagadas = multas.filter((multa) => multa.pagada);

    const deudaPendiente = multasPendientes.reduce(
        (total, multa) => total + Number(multa.importe),
        0
    );

    const totalRecaudado = multasPagadas.reduce(
        (total, multa) => total + Number(multa.importe),
        0
    );

    const jugadoresSancionados = new Set(
        multas.map((multa) => multa.idJugador)
    ).size;

    const totalMultas = multas.length;

    const porcentajePagadas = totalMultas > 0
        ? (multasPagadas.length / totalMultas) * 100
        : 0;

    const porcentajePendientes = totalMultas > 0
        ? (multasPendientes.length / totalMultas) * 100
        : 0;

    return {
        deudaPendiente: Number(deudaPendiente.toFixed(2)),
        totalRecaudado: Number(totalRecaudado.toFixed(2)),
        importeTotal: Number((deudaPendiente + totalRecaudado).toFixed(2)),
        jugadoresSancionados,
        estadisticasMultas: {
            totalMultas,
            multasPagadas: multasPagadas.length,
            multasPendientes: multasPendientes.length,
            porcentajePagadas: Number(porcentajePagadas.toFixed(2)),
            porcentajePendientes: Number(porcentajePendientes.toFixed(2))
        }
    };
};

// OBTENER RANKING DE JUGADORES CON MAYOR DEUDA
const obtenerRankingDeuda = async () => {
    const multas = await MultasJugador.findAll({
        where: {
            activa: true,
            pagada: false
        },
        include: [
            {
                model: Jugador,
                as: "jugador",
                attributes: ["id", "nombre", "apodo"]
            }
        ]
    });

    const jugadores = {};

    multas.forEach((multa) => {
        const idJugador = multa.idJugador;

        if (!jugadores[idJugador]) {
            jugadores[idJugador] = {
                idJugador,
                nombre: multa.jugador.nombre,
                apodo: multa.jugador.apodo,
                deudaPendiente: 0,
                totalMultas: 0
            };
        }

        jugadores[idJugador].deudaPendiente += Number(multa.importe);
        jugadores[idJugador].totalMultas++;
    });

    return Object.values(jugadores)
        .map((jugador) => ({
            ...jugador,
            deudaPendiente: Number(jugador.deudaPendiente.toFixed(2))
        }))
        .sort((a, b) => b.deudaPendiente - a.deudaPendiente)
        .slice(0, 5);
};

// OBTENER RANKING DE JUGADORES CON MÁS MULTAS
const obtenerRankingMultas = async () => {
    const multas = await MultasJugador.findAll({
        where: {
            activa: true
        },
        include: [
            {
                model: Jugador,
                as: "jugador",
                attributes: ["id", "nombre", "apodo"]
            }
        ]
    });

    const jugadores = {};

    multas.forEach((multa) => {
        const idJugador = multa.idJugador;

        if (!jugadores[idJugador]) {
            jugadores[idJugador] = {
                idJugador,
                nombre: multa.jugador.nombre,
                apodo: multa.jugador.apodo,
                totalMultas: 0
            };
        }

        jugadores[idJugador].totalMultas++;
    });

    return Object.values(jugadores)
        .sort((a, b) => b.totalMultas - a.totalMultas)
        .slice(0, 5);
};

export default {
    obtenerResumen,
    obtenerRankingDeuda,
    obtenerRankingMultas
}