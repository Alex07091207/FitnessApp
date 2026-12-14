import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { server } from '../mocks/server';
import WorkoutForm from '../components/WorkoutForm';

describe('WorkoutForm', () => {
  // Verifica la validación cuando el usuario envía campos vacíos o duración inválida.
  it('muestra un mensaje de error si los campos son inválidos', async () => {
    const mockOnCreated = jest.fn();
    render(<WorkoutForm onWorkoutCreated={mockOnCreated} />);

    userEvent.click(screen.getByTestId('submit-workout'));

    expect(await screen.findByTestId('form-error')).toHaveTextContent(
      'Ingresa un título y una duración válida mayor a 0.'
    );
    expect(mockOnCreated).not.toHaveBeenCalled();
  });

  // Verifica el registro exitoso en la API REST mock y la limpieza del formulario.
  it('registra un nuevo entrenamiento correctamente y limpia los campos', async () => {
    const mockOnCreated = jest.fn();
    render(<WorkoutForm onWorkoutCreated={mockOnCreated} />);

    userEvent.type(screen.getByTestId('input-title'), 'Circuito Funcional');
    userEvent.type(screen.getByTestId('input-duration'), '35');
    userEvent.selectOptions(screen.getByTestId('select-category'), 'Fuerza');
    userEvent.click(screen.getByTestId('submit-workout'));

    await waitFor(() => {
      expect(screen.getByTestId('input-title')).toHaveValue('');
    });

    expect(mockOnCreated).toHaveBeenCalledTimes(1);
    expect(mockOnCreated).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Circuito Funcional',
        duration: 35,
        category: 'Fuerza',
        completed: false,
      })
    );
  });

  // Verifica el manejo de error cuando el endpoint POST falla.
  it('muestra un error cuando la API falla al guardar el entrenamiento', async () => {
    server.use(
      rest.post('/api/workouts', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    const mockOnCreated = jest.fn();
    render(<WorkoutForm onWorkoutCreated={mockOnCreated} />);

    userEvent.type(screen.getByTestId('input-title'), 'Sprint en pista');
    userEvent.type(screen.getByTestId('input-duration'), '20');
    userEvent.click(screen.getByTestId('submit-workout'));

    expect(await screen.findByTestId('form-error')).toHaveTextContent(
      'No se pudo registrar el entrenamiento.'
    );
    expect(mockOnCreated).not.toHaveBeenCalled();
  });
});