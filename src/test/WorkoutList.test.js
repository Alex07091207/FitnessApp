import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { rest } from 'msw';
import { server } from '../mocks/server';
import WorkoutList from '../components/WorkoutList';

const renderWorkoutList = () =>
  render(
    <MemoryRouter>
      <WorkoutList />
    </MemoryRouter>
  );

describe('WorkoutList', () => {
  // Verifica la carga inicial desde la API REST mock y el resumen de progreso.
  it('carga y muestra los entrenamientos disponibles desde la API REST', async () => {
    renderWorkoutList();

    expect(screen.getByTestId('loading-message')).toBeInTheDocument();
    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();
    expect(screen.getByText('Rutina de Fuerza Tren Superior')).toBeInTheDocument();
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Completados: 1 de 4'
    );
  });

  // Verifica el filtrado por categoría y el mensaje cuando una categoría no tiene elementos.
  it('filtra entrenamientos por categoría y muestra mensaje si no hay resultados', async () => {
    server.use(
      rest.get('/api/workouts', (req, res, ctx) => {
        return res(
          ctx.status(200),
          ctx.json([
            {
              id: '1',
              title: 'Cardio HIIT Intenso',
              duration: 30,
              category: 'Cardio',
              completed: false,
            },
          ])
        );
      })
    );

    renderWorkoutList();

    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();

    userEvent.selectOptions(screen.getByTestId('category-filter'), 'Flexibilidad');
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();

    userEvent.selectOptions(screen.getByTestId('category-filter'), 'Cardio');
    expect(screen.getByText('Cardio HIIT Intenso')).toBeInTheDocument();
  });

  // Verifica que al registrar un entrenamiento desde el formulario aparezca en el listado.
  it('agrega un nuevo entrenamiento al listado al enviarlo en el formulario', async () => {
    renderWorkoutList();

    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();

    userEvent.type(screen.getByTestId('input-title'), 'Natación de resistencia');
    userEvent.type(screen.getByTestId('input-duration'), '40');
    userEvent.selectOptions(screen.getByTestId('select-category'), 'Cardio');
    userEvent.click(screen.getByTestId('submit-workout'));

    expect(await screen.findByText('Natación de resistencia')).toBeInTheDocument();
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Completados: 1 de 5'
    );
  });

  // Verifica el cambio de estado entre pendiente y completado mediante PATCH.
  it('permite alternar el estado completado de un entrenamiento', async () => {
    renderWorkoutList();

    expect(await screen.findByTestId('status-1')).toHaveTextContent(
      'Estado: Pendiente'
    );

    userEvent.click(screen.getByTestId('toggle-btn-1'));

    await waitFor(() => {
      expect(screen.getByTestId('status-1')).toHaveTextContent(
        'Estado: Completado'
      );
    });
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Completados: 2 de 4'
    );

    userEvent.click(screen.getByTestId('toggle-btn-1'));

    await waitFor(() => {
      expect(screen.getByTestId('status-1')).toHaveTextContent(
        'Estado: Pendiente'
      );
    });
  });

  // Verifica el manejo de error cuando falla la carga inicial GET.
  it('muestra un error cuando falla la obtención de entrenamientos', async () => {
    server.use(
      rest.get('/api/workouts', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    renderWorkoutList();

    expect(await screen.findByTestId('list-error')).toHaveTextContent(
      'Error al cargar los entrenamientos.'
    );
  });

  // Verifica el manejo de error cuando falla la actualización de estado PATCH.
  it('muestra un error cuando falla al actualizar el estado de un entrenamiento', async () => {
    server.use(
      rest.patch('/api/workouts/:id/toggle', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    renderWorkoutList();

    expect(await screen.findByTestId('toggle-btn-1')).toBeInTheDocument();
    userEvent.click(screen.getByTestId('toggle-btn-1'));

    expect(await screen.findByTestId('list-error')).toHaveTextContent(
      'No se pudo actualizar el estado del entrenamiento.'
    );
  });
});