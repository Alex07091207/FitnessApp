// Datos iniciales de entrenamientos para la API REST mock.
const initialWorkouts = [
  {
    id: '1',
    title: 'Cardio HIIT Intenso',
    duration: 30,
    category: 'Cardio',
    completed: false,
  },
  {
    id: '2',
    title: 'Rutina de Fuerza Tren Superior',
    duration: 45,
    category: 'Fuerza',
    completed: true,
  },
  {
    id: '3',
    title: 'Yoga y Movilidad Articular',
    duration: 25,
    category: 'Flexibilidad',
    completed: false,
  },
  {
    id: '4',
    title: 'Entrenamiento de Piernas y Core',
    duration: 50,
    category: 'Fuerza',
    completed: false,
  },
];

// Detalles adicionales para la API GraphQL mock.
const initialWorkoutDetails = {
  '1': {
    id: '1',
    caloriesBurned: 380,
    exercises: [
      { name: 'Burpees', sets: 4, reps: '15 reps' },
      { name: 'Mountain Climbers', sets: 4, reps: '30 seg' },
      { name: 'Saltos de tijera', sets: 3, reps: '40 seg' },
    ],
  },
  '2': {
    id: '2',
    caloriesBurned: 310,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: '10 reps' },
      { name: 'Remo con barra', sets: 4, reps: '12 reps' },
      { name: 'Press militar', sets: 3, reps: '10 reps' },
    ],
  },
  '3': {
    id: '3',
    caloriesBurned: 140,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: '5 ciclos' },
      { name: 'Estiramiento de cadera', sets: 3, reps: '45 seg' },
      { name: 'Postura del niño', sets: 2, reps: '60 seg' },
    ],
  },
  '4': {
    id: '4',
    caloriesBurned: 420,
    exercises: [
      { name: 'Sentadillas con barra', sets: 4, reps: '10 reps' },
      { name: 'Peso muerto rumano', sets: 4, reps: '12 reps' },
      { name: 'Plancha abdominal', sets: 3, reps: '60 seg' },
    ],
  },
};

let workouts = initialWorkouts.map((item) => ({ ...item }));
let workoutDetails = JSON.parse(JSON.stringify(initialWorkoutDetails));

export const getWorkouts = () => workouts;

export const addWorkout = ({ title, duration, category }) => {
  const newId = String(workouts.length + 1);
  const newWorkout = {
    id: newId,
    title,
    duration: Number(duration),
    category,
    completed: false,
  };
  workouts = [...workouts, newWorkout];

  // Genera un detalle base para que también funcione al consultar GraphQL.
  workoutDetails[newId] = {
    id: newId,
    caloriesBurned: Number(duration) * 8,
    exercises: [
      { name: 'Calentamiento general', sets: 2, reps: '5 min' },
      { name: `Bloque principal de ${category}`, sets: 4, reps: '12 reps' },
      { name: 'Enfriamiento y elongación', sets: 1, reps: '5 min' },
    ],
  };

  return newWorkout;
};

export const toggleWorkoutCompleted = (id) => {
  let updated = null;
  workouts = workouts.map((workout) => {
    if (workout.id === id) {
      updated = { ...workout, completed: !workout.completed };
      return updated;
    }
    return workout;
  });
  return updated;
};

export const getWorkoutDetailById = (id) => workoutDetails[id] || null;

export const resetMockData = () => {
  workouts = initialWorkouts.map((item) => ({ ...item }));
  workoutDetails = JSON.parse(JSON.stringify(initialWorkoutDetails));
};