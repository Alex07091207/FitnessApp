import '@testing-library/jest-dom';
import 'whatwg-fetch';
import { server } from './mocks/server';
import { resetMockData } from './mocks/data';

// Inicia el servidor de MSW antes de ejecutar todas las pruebas.
beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }));

// Restablece los handlers y datos mock después de cada prueba.
afterEach(() => {
  server.resetHandlers();
  resetMockData();
});

// Cierra el servidor de MSW al finalizar todas las pruebas.
afterAll(() => server.close());