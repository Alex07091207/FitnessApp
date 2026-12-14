import { setupWorker } from 'msw';
import { handlers } from './handlers';

// Configura el Service Worker de MSW para el entorno del navegador.
export const worker = setupWorker(...handlers);