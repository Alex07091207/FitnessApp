import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { createApolloClient } from '../apolloClient';
import App from '../App';

describe('App', () => {
  // Verifica el flujo de navegación desde el listado hacia el detalle y de vuelta.
  it('navega desde el listado al detalle de un entrenamiento y regresa', async () => {
    const client = createApolloClient();
    render(
      <ApolloProvider client={client}>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    );

    expect(
      screen.getByText('FitTrack — Seguimiento de Entrenamientos')
    ).toBeInTheDocument();

    const detailLink = await screen.findByTestId('detail-link-2');
    userEvent.click(detailLink);

    expect(await screen.findByTestId('calories-burned')).toHaveTextContent(
      '310 kcal'
    );
    expect(screen.getByText('Press de banca')).toBeInTheDocument();

    userEvent.click(screen.getByTestId('back-link'));
    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();
  });
});