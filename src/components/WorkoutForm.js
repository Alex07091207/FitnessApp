import React, { useState } from 'react';

// Formulario controlado para registrar un nuevo entrenamiento en la API REST.
function WorkoutForm({ onWorkoutCreated }) {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('Cardio');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!title.trim() || !duration || Number(duration) <= 0) {
      setError('Ingresa un título y una duración válida mayor a 0.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          duration: Number(duration),
          category,
        }),
      });

      if (!response.ok) {
        throw new Error('No se pudo registrar el entrenamiento.');
      }

      const createdWorkout = await response.json();
      onWorkoutCreated(createdWorkout);
      setTitle('');
      setDuration('');
      setCategory('Cardio');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card form-section">
      <h2>Registrar nuevo entrenamiento</h2>
      <form onSubmit={handleSubmit} data-testid="workout-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="workout-title">Título</label>
            <input
              id="workout-title"
              data-testid="input-title"
              type="text"
              placeholder="Ej: Circuito Full Body"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="workout-duration">Duración (min)</label>
            <input
              id="workout-duration"
              data-testid="input-duration"
              type="number"
              placeholder="Ej: 40"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="workout-category">Categoría</label>
            <select
              id="workout-category"
              data-testid="select-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Cardio">Cardio</option>
              <option value="Fuerza">Fuerza</option>
              <option value="Flexibilidad">Flexibilidad</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="error-message" role="alert" data-testid="form-error">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
          data-testid="submit-workout"
        >
          {submitting ? 'Guardando...' : 'Agregar entrenamiento'}
        </button>
      </form>
    </section>
  );
}

export default WorkoutForm;