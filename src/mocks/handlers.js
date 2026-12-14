import { rest, graphql } from 'msw';
import {
  getWorkouts,
  addWorkout,
  toggleWorkoutCompleted,
  getWorkoutDetailById,
} from './data';

export const handlers = [
  // Endpoint REST para listar los entrenamientos disponibles.
  rest.get('/api/workouts', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(getWorkouts()));
  }),

  // Endpoint REST para registrar un nuevo entrenamiento.
  rest.post('/api/workouts', async (req, res, ctx) => {
    const body = await req.json();
    const created = addWorkout(body);
    return res(ctx.status(201), ctx.json(created));
  }),

  // Endpoint REST para alternar el estado completado de un entrenamiento.
  rest.patch('/api/workouts/:id/toggle', (req, res, ctx) => {
    const { id } = req.params;
    const updated = toggleWorkoutCompleted(id);
    if (!updated) {
      return res(
        ctx.status(404),
        ctx.json({ message: 'Entrenamiento no encontrado' })
      );
    }
    return res(ctx.status(200), ctx.json(updated));
  }),

  // Consulta GraphQL para obtener detalles adicionales de cada entrenamiento.
  graphql.query('GetWorkoutDetail', (req, res, ctx) => {
    const { id } = req.variables;
    const detail = getWorkoutDetailById(id);

    if (!detail) {
      return res(
        ctx.errors([
          {
            message: 'No se encontraron detalles para este entrenamiento',
          },
        ])
      );
    }

    return res(
      ctx.data({
        workoutDetail: detail,
      })
    );
  }),
];