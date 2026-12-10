Cypress.Commands.add("login", (usuario, clave) => {
  cy.visit("/");
  cy.get('[data-test="username"]').type(usuario);
  cy.get('[data-test="password"]').type(clave);
  cy.get('[data-test="login-button"]').click();
});


Cypress.Commands.add("irACheckoutConProducto", () => {
  cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.get('[data-test="checkout"]').click();
});
