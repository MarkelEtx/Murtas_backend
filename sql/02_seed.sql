
BEGIN;

-- =====================================
-- 1. PERSONAS
-- =====================================

INSERT INTO public.persona (nombre, email, contrasena)
VALUES
('Carlos García', 'carlos@gmail.com', '123456'),
('Miguel López', 'miguel@gmail.com', '123456'),
('David Fernández', 'david@gmail.com', '123456'),
('Javier Martínez', 'javier@gmail.com', '123456'),
('Pablo Sánchez', 'pablo@gmail.com', '123456'),
('Alejandro Ruiz', 'alejandro@gmail.com', '123456'),
('Daniel Pérez', 'daniel@gmail.com', '123456'),
('Álvaro Gómez', 'alvaro@gmail.com', '123456'),
('Sergio Díaz', 'sergio@gmail.com', '123456'),
('Adrián Moreno', 'adrian@gmail.com', '123456'),
('Mario Jiménez', 'mario@gmail.com', '123456'),
('Diego Álvarez', 'diego@gmail.com', '123456'),
('Raúl Romero', 'raul@gmail.com', '123456'),
('Iván Torres', 'ivan@gmail.com', '123456'),
('Hugo Navarro', 'hugo@gmail.com', '123456'),
('Marcos Domínguez', 'marcos@gmail.com', '123456'),
('Rubén Castro', 'ruben@gmail.com', '123456');

-- =====================================
-- 2. TEMPORADAS
-- =====================================

INSERT INTO public.temporada
(nombre, fecha_inicio, fecha_fin, activa)
VALUES
('2025-2026', '2025-09-01', '2026-06-30', false),
('2026-2027', '2026-09-01', '2027-06-30', true);

-- =====================================
-- 3. TIPOS DE MULTAS
-- =====================================

INSERT INTO public.tipos_multas
(nombre, descripcion, importe_base, activa)
VALUES
('Retraso', 'Llegar tarde al entrenamiento', 5.00, true),
('Falta entrenamiento', 'No asistir al entrenamiento sin justificar', 10.00, true),
('Falta partido', 'No asistir a un partido sin justificar', 20.00, true),
('Retraso partido', 'Llegar tarde a la convocatoria del partido', 10.00, true),
('Olvidar equipación', 'No traer la equipación correspondiente', 5.00, true),
('Olvidar material', 'No traer el material necesario para entrenar', 3.00, true),
('Falta de respeto', 'Faltar al respeto a compañeros o entrenador', 15.00, true),
('Mal comportamiento', 'Comportamiento inadecuado durante el entrenamiento', 10.00, true),
('Tarjeta amarilla', 'Recibir tarjeta amarilla por protestar', 5.00, true),
('Tarjeta roja', 'Recibir tarjeta roja por conducta antideportiva', 25.00, true),
('No avisar ausencia', 'No comunicar previamente una ausencia', 8.00, true),
('Olvidar documentación', 'No llevar la documentación necesaria', 5.00, true),
('Manos de mantequilla', 'Dejar escapar un balón fácil durante el entrenamiento o partido', 2.00, true),
('Placaje de mantequilla', 'Intentar placar y no conseguir detener al rival', 3.00, true),
('Pase a Cuenca', 'Realizar un pase que acaba muy lejos del compañero', 2.00, true),
('Turista en defensa', 'Desaparecer de la línea defensiva durante una jugada', 3.00, true),
('Francotirador', 'Falllar una transformación de manera espectacular', 3.00, true),
('El aspirador', 'Comerse casi toda la comida del tercer tiempo', 3.00, true),
('Artaburu del partido', 'Ser elegido como el peor jugador del partido por votación del equipo', 5.00, true);

-- =====================================
-- 4. JUGADORES
-- =====================================

INSERT INTO public.jugador
(id_persona, nombre, capitan, posicion, dorsal, fecha_alta)
VALUES
(1, 'Carlos García', true, 1, 10, '2025-09-01'),
(2, 'Miguel López', false, 2, 7, '2025-09-01'),
(3, 'David Fernández', false, 3, 9, '2025-09-01'),
(4, 'Javier Martínez', false, 4, 1, '2025-09-01'),
(5, 'Pablo Sánchez', false, 5, 4, '2025-09-01'),
(6, 'Alejandro Ruiz', false, 6, 8, '2025-09-01'),
(7, 'Daniel Pérez', false, 7, 11, '2025-09-01'),
(8, 'Álvaro Gómez', false, 8, 6, '2025-09-01'),
(9, 'Sergio Díaz', false, 9, 3, '2025-09-01'),
(10, 'Adrián Moreno', false, 10, 5, '2025-09-01'),
(11, 'Mario Jiménez', false, 11, 12, '2025-09-01'),
(12, 'Diego Álvarez', false, 12, 14, '2025-09-01'),
(13, 'Raúl Romero', false, 13, 15, '2025-09-01'),
(14, 'Iván Torres', false, 14, 17, '2025-09-01'),
(15, 'Hugo Navarro', false, 15, 18, '2025-09-01'),
(16, 'Marcos Domínguez', false, 16, 20, '2025-09-01'),
(17, 'Rubén Castro', false, 17, 21, '2025-09-01');

-- =====================================
-- 5. MULTAS DE JUGADORES
-- =====================================

INSERT INTO public.multas_jugador
(id_jugador, id_tipomulta, id_temporada, importe,
 fecha_multa, pagada, activa, observaciones)
VALUES
(1, 1, 2, 5.00, '2026-09-10', false, true, 'Llegó 15 minutos tarde'),
(1, 3, 2, 20.00, '2026-09-25', true, true, 'No asistió al partido'),
(1, 5, 2, 5.00, '2026-10-05', false, true, 'Olvidó la equipación'),
(2, 2, 2, 10.00, '2026-09-15', true, true, 'Falta sin justificar'),
(2, 1, 2, 5.00, '2026-10-02', false, true, 'Llegó tarde al entrenamiento'),
(2, 9, 2, 5.00, '2026-10-15', false, true, 'Tarjeta por protestar'),
(3, 1, 2, 5.00, '2026-09-20', false, true, 'Llegó tarde al entrenamiento'),
(3, 6, 2, 3.00, '2026-10-08', true, true, 'Olvidó el material deportivo'),
(4, 4, 2, 10.00, '2026-09-18', false, true, 'Llegó tarde a la convocatoria'),
(4, 2, 2, 10.00, '2026-10-12', false, true, 'No acudió al entrenamiento'),
(5, 5, 2, 5.00, '2026-09-22', true, true, 'Olvidó la equipación'),
(5, 1, 2, 5.00, '2026-10-20', false, true, 'Llegó tarde'),
(6, 7, 2, 15.00, '2026-09-28', false, true, 'Falta de respeto'),
(6, 1, 2, 5.00, '2026-10-18', true, true, 'Llegó tarde'),
(7, 3, 2, 20.00, '2026-09-30', false, true, 'No asistió al partido'),
(7, 8, 2, 10.00, '2026-10-22', false, true, 'Mal comportamiento'),
(8, 1, 2, 5.00, '2026-09-12', true, true, 'Llegó tarde'),
(8, 6, 2, 3.00, '2026-10-25', false, true, 'No trajo el material'),
(9, 9, 2, 5.00, '2026-09-19', false, true, 'Tarjeta amarilla por protestar'),
(9, 1, 2, 5.00, '2026-10-10', true, true, 'Llegó tarde'),
(10, 10, 2, 25.00, '2026-09-26', false, true, 'Tarjeta roja por conducta antideportiva'),
(10, 11, 2, 8.00, '2026-10-28', false, true, 'No avisó de su ausencia'),
(11, 2, 2, 10.00, '2026-09-14', true, true, 'Falta sin justificar'),
(11, 5, 2, 5.00, '2026-10-16', false, true, 'Olvidó la equipación'),
(12, 1, 2, 5.00, '2026-09-17', false, true, 'Llegó tarde'),
(12, 4, 2, 10.00, '2026-10-21', true, true, 'Llegó tarde al partido'),
(13, 3, 2, 20.00, '2026-09-29', false, true, 'No asistió al partido'),
(13, 12, 2, 5.00, '2026-10-30', false, true, 'Olvidó la documentación'),
(14, 8, 2, 10.00, '2026-09-23', true, true, 'Mal comportamiento'),
(14, 1, 2, 5.00, '2026-10-19', false, true, 'Llegó tarde'),
(15, 2, 2, 10.00, '2026-09-27', false, true, 'Falta sin justificar'),
(15, 9, 2, 5.00, '2026-10-26', false, true, 'Tarjeta amarilla'),
(16, 6, 2, 3.00, '2026-09-16', true, true, 'Olvidó el material'),
(16, 1, 2, 5.00, '2026-10-24', false, true, 'Llegó tarde'),
(17, 7, 2, 15.00, '2026-09-21', false, true, 'Falta de respeto');


COMMIT;---------------------------------------------------------------
--  Consultas de comprobación (opcionales)
-- ---------------------------------------------------------------------
-- Héroes con su creador y sus poderes:
--   SELECT h.name AS heroe, u.username AS creador,
--          STRING_AGG(p.name, ', ' ORDER BY p.name) AS poderes
--   FROM heroes h
--   JOIN users u            ON u.id = h.user_id
--   LEFT JOIN hero_powers hp ON hp.hero_id = h.id
--   LEFT JOIN powers p       ON p.id = hp.power_id
--   GROUP BY h.id, u.username
--   ORDER BY h.id;
--
-- Poderes y cuántos héroes los tienen (incluye los que no tiene nadie):
--   SELECT p.name, COUNT(hp.hero_id) AS num_heroes
--   FROM powers p
--   LEFT JOIN hero_powers hp ON hp.power_id = p.id
--   GROUP BY p.id
--   ORDER BY num_heroes DESC;