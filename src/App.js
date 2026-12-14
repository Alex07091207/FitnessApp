import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WorkoutList from './components/WorkoutList';
import WorkoutDetail from './components/WorkoutDetail';
import './App.css';

// Componente principal que define el encabezado y las rutas de la aplicación.
function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>FitTrack — Seguimiento de Entrenamientos</h1>
        <p>Registra, organiza y haz seguimiento a tus rutinas diarias</p>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<WorkoutList />} />
          <Route path="/workout/:id" element={<WorkoutDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;