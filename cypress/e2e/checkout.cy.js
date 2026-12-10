describe("Módulo de Checkout - SauceDemo", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.fixture("usuarios").then((datos) => {
      cy.login(datos.valido.usuario, datos.valido.clave);
    });

    cy.irACheckoutConProducto();
  });

  it("Debe completar una compra exitosamente y mostrar el mensaje de confirmación", () => {
    cy.fixture("cliente").then((cliente) => {
      cy.get('[data-test="firstName"]').type(cliente.valido.nombre);
      cy.get('[data-test="lastName"]').type(cliente.valido.apellido);
      cy.get('[data-test="postalCode"]').type(cliente.valido.codigoPostal);
    });

    cy.get('[data-test="continue"]').click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get('[data-test="finish"]').click();

    cy.url().should("include", "/checkout-complete.html");
    cy.get('[data-test="complete-header"]').should("have.text", "Thank you for your order!");
  });

  it("Debe mostrar un error si se intenta continuar con campos obligatorios vacíos", () => {
    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Error: First Name is required");
  });
});
