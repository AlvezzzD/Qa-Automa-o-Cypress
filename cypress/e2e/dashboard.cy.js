describe("Dashboard", () => {

  beforeEach(() => {
    cy.login();
  });

  it("Validar CSS do card", () => {
    cy.get('.orangehrm-attendance-card-state')
      .should('have.css', 'font-size', '12px')
      .and('have.css', 'font-family', '"Nunito Sans", sans-serif');
  });

  it("Validar imagem do funcionário", () => {
    cy.get('.employee-image')
      .should('have.attr', 'src')
      .and('include', 'viewPhoto');
  });

});