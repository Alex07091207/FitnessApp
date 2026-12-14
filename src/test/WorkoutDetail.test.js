import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { createApolloClient } from '../apolloClient';
import WorkoutDetail from '../components/WorkoutDetail';

const renderDetailRoute = (workoutId) => {
  const client = createApolloClient();
  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={[`/workout/${workoutId}`]}>
        <Routes>
          <Route path="/workout/:id" element={<WorkoutDetail />} />
        </Routes>
      </MemoryRouter>
    </ApolloProvider>
  );
};

describe('WorkoutDetail', () => {
  // Verifica la consulta GraphQL exitosa con calorías y ejercicios específicos.
  it('muestra calorías quemadas y ejercicios obtenidos desde GraphQL', async () => {
    renderDetailRoute('1');

    expect(screen.getByTestId('detail-loading')).toBeInTheDocument();
    expect(await screen.findByTestId('workout-detail')).toBeInTheDocument();
    expect(screen.getByTestId('calories-burned')).toHaveTextContent('380 kcal');
    expect(screen.getByText('Burpees')).toBeInTheDocument();
    expect(screen.getByText('Mountain Climbers')).toBeInTheDocument();
  });

  // Verifica el mensaje de error cuando GraphQL responde con un ID inexistente.
  it('muestra un mensaje de error si el entrenamiento no existe en GraphQL', async () => {
    renderDetailRoute('999');

    expect(await screen.findByTestId('detail-error')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'No se encontraron detalles para este entrenamiento'
    );
  });
});