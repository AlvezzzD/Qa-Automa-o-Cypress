describe("My Info", () => {

  beforeEach(() => {
    cy.login();
  });

  it("Editar nome do usuário", () => {
    cy.contains('My Info').click();

    cy.get('[name="firstName"]')
      .clear()
      .type("Matheus");

    cy.get('[name="middleName"]')
      .clear()
      .type("Alves");

    cy.contains('Save').click();

    cy.get('[name="firstName"]').should('have.value', 'Matheus');
  });

  it("Validar campo visível", () => {
    cy.contains('My Info').click();

    cy.get('[name="firstName"]').should('be.visible');
  });

});