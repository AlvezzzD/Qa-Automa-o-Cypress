describe("Login", () => {

  it("Login com sucesso", () => {
    cy.login();
    cy.url().should('include', 'dashboard');
  });

  it("Login inválido", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get('[name="username"]').type("Admin");
    cy.get('[name="password"]').type("errado");
    cy.get(".oxd-button").click();

    cy.contains('Invalid credentials').should('be.visible');
  });

});