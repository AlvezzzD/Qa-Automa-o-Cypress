Cypress.Commands.add('login', 
    (username = 'Admin', password = 'admin123') => {
  cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  cy.get('[name="username"]').type(username);
  cy.get('[name="password"]').type(password);
  cy.get(".oxd-button").click();
});