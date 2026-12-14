import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Configura el servidor de MSW para las pruebas unitarias con Jest.
export const server = setupServer(...handlers);