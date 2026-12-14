describe('Flujos E2E - FitTrack Seguimiento de Entrenamientos', () => {
  beforeEach(() => {
    // Cada prueba inicia desde la raíz con un estado limpio del mock.
    cy.visit('/');
    cy.get('[data-testid="workout-card-1"]', { timeout: 10000 }).should(
      'be.visible'
    );
  });

  it('1. Lista los entrenamientos iniciales y muestra el resumen de progreso', () => {
    cy.contains('FitTrack — Seguimiento de Entrenamientos').should('be.visible');
    cy.get('[data-testid="workout-list"] li').should('have.length', 4);
    cy.get('[data-testid="progress-summary"]').should(
      'contain',
      'Completados: 1 de 4'
    );
    cy.contains('Cardio HIIT Intenso').should('be.visible');
  });

  it('2. Filtra los entrenamientos por categoría correctamente', () => {
    cy.get('[data-testid="category-filter"]').select('Fuerza');
    cy.get('[data-testid="workout-list"] li').should('have.length', 2);
    cy.contains('Rutina de Fuerza Tren Superior').should('be.visible');
    cy.contains('Cardio HIIT Intenso').should('not.exist');

    cy.get('[data-testid="category-filter"]').select('Todas');
    cy.get('[data-testid="workout-list"] li').should('have.length', 4);
  });

  it('3. Valida el formulario y permite registrar un nuevo entrenamiento', () => {
    // Primero verifica la validación con campos vacíos.
    cy.get('[data-testid="submit-workout"]').click();
    cy.get('[data-testid="form-error"]')
      .should('be.visible')
      .and('contain', 'Ingresa un título y una duración válida');

    // Luego registra un entrenamiento válido.
    cy.get('[data-testid="input-title"]').type('Ciclismo Indoor');
    cy.get('[data-testid="input-duration"]').type('45');
    cy.get('[data-testid="select-category"]').select('Cardio');
    cy.get('[data-testid="submit-workout"]').click();

    cy.contains('Ciclismo Indoor').should('be.visible');
    cy.get('[data-testid="progress-summary"]').should(
      'contain',
      'Completados: 1 de 5'
    );
  });

  it('4. Permite marcar un entrenamiento como completado y actualiza el progreso', () => {
    cy.get('[data-testid="status-1"]').should('contain', 'Estado: Pendiente');
    cy.get('[data-testid="toggle-btn-1"]').click();

    cy.get('[data-testid="status-1"]').should('contain', 'Estado: Completado');
    cy.get('[data-testid="progress-summary"]').should(
      'contain',
      'Completados: 2 de 4'
    );
  });

  it('5. Navega al detalle GraphQL de un entrenamiento y regresa al listado', () => {
    cy.get('[data-testid="detail-link-1"]').click();

    cy.url().should('include', '/workout/1');
    cy.get('[data-testid="workout-detail"]').should('be.visible');
    cy.get('[data-testid="calories-burned"]').should('contain', '380 kcal');
    cy.get('[data-testid="exercise-list"]').should('contain', 'Burpees');

    cy.get('[data-testid="back-link"]').click();
    cy.url().should('eq', 'http://localhost:3000/');
    cy.get('[data-testid="workout-card-1"]').should('be.visible');
  });
});