import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import WorkoutForm from './WorkoutForm';

// Lista los entrenamientos disponibles y permite registrar, filtrar y hacer seguimiento.
function WorkoutList() {
  const [workouts, setWorkouts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await fetch('/api/workouts');
        if (!response.ok) {
          throw new Error('Error al cargar los entrenamientos.');
        }
        const data = await response.json();
        setWorkouts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  const handleWorkoutCreated = (newWorkout) => {
    setWorkouts((prev) => [...prev, newWorkout]);
  };

  const handleToggleCompleted = async (id) => {
    try {
      const response = await fetch(`/api/workouts/${id}/toggle`, {
        method: 'PATCH',
      });
      if (!response.ok) {
        throw new Error('No se pudo actualizar el estado del entrenamiento.');
      }
      const updated = await response.json();
      setWorkouts((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredWorkouts =
    selectedCategory === 'Todas'
      ? workouts
      : workouts.filter((w) => w.category === selectedCategory);

  const completedCount = workouts.filter((w) => w.completed).length;

  return (
    <div className="workout-page">
      <WorkoutForm onWorkoutCreated={handleWorkoutCreated} />

      <section className="card list-section">
        <div className="list-header">
          <div>
            <h2>Planes de entrenamiento</h2>
            <p className="summary-text" data-testid="progress-summary">
              Completados: {completedCount} de {workouts.length}
            </p>
          </div>

          <div className="filter-group">
            <label htmlFor="category-filter">Filtrar por categoría:</label>
            <select
              id="category-filter"
              data-testid="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="Todas">Todas</option>
              <option value="Cardio">Cardio</option>
              <option value="Fuerza">Fuerza</option>
              <option value="Flexibilidad">Flexibilidad</option>
            </select>
          </div>
        </div>

        {loading && <p data-testid="loading-message">Cargando entrenamientos...</p>}

        {error && (
          <p className="error-message" role="alert" data-testid="list-error">
            {error}
          </p>
        )}

        {!loading && !error && filteredWorkouts.length === 0 && (
          <p data-testid="empty-message">
            No hay entrenamientos registrados en esta categoría.
          </p>
        )}

        <ul className="workout-grid" data-testid="workout-list">
          {filteredWorkouts.map((workout) => (
            <li
              key={workout.id}
              className={`workout-item ${workout.completed ? 'completed' : ''}`}
              data-testid={`workout-card-${workout.id}`}
            >
              <div className="workout-info">
                <span className="badge">{workout.category}</span>
                <h3>{workout.title}</h3>
                <p>Duración: {workout.duration} min</p>
                <p className="status-label" data-testid={`status-${workout.id}`}>
                  Estado: {workout.completed ? 'Completado' : 'Pendiente'}
                </p>
              </div>

              <div className="workout-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleToggleCompleted(workout.id)}
                  data-testid={`toggle-btn-${workout.id}`}
                >
                  {workout.completed ? 'Marcar pendiente' : 'Marcar completado'}
                </button>
                <Link
                  to={`/workout/${workout.id}`}
                  className="btn-link"
                  data-testid={`detail-link-${workout.id}`}
                >
                  Ver detalles
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default WorkoutList;