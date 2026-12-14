import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { gql, useQuery } from '@apollo/client';

// Consulta GraphQL para obtener calorías y ejercicios específicos.
export const GET_WORKOUT_DETAIL = gql`
  query GetWorkoutDetail($id: ID!) {
    workoutDetail(id: $id) {
      id
      caloriesBurned
      exercises {
        name
        sets
        reps
      }
    }
  }
`;

// Muestra el detalle individual de un entrenamiento obtenido desde GraphQL.
function WorkoutDetail() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_WORKOUT_DETAIL, {
    variables: { id },
  });

  if (loading) {
    return (
      <section className="card" data-testid="detail-loading">
        <p>Cargando detalles del entrenamiento...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="card" data-testid="detail-error">
        <p className="error-message" role="alert">
          Error al cargar detalles: {error.message}
        </p>
        <Link to="/" className="btn-link">
          Volver al listado
        </Link>
      </section>
    );
  }

  const { caloriesBurned, exercises } = data.workoutDetail;

  return (
    <section className="card detail-section" data-testid="workout-detail">
      <Link to="/" className="back-link" data-testid="back-link">
        &larr; Volver al listado
      </Link>

      <h2>Detalle del entrenamiento #{id}</h2>
      <p className="calories-highlight" data-testid="calories-burned">
        Calorías estimadas quemadas: <strong>{caloriesBurned} kcal</strong>
      </p>

      <h3>Ejercicios incluidos</h3>
      <ul className="exercise-list" data-testid="exercise-list">
        {exercises.map((exercise, index) => (
          <li key={`${exercise.name}-${index}`} className="exercise-item">
            <span className="exercise-name">{exercise.name}</span>
            <span className="exercise-meta">
              {exercise.sets} series &times; {exercise.reps}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WorkoutDetail;