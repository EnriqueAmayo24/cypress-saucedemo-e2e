describe("Módulo de Autenticación - SauceDemo", () => {
  let usuarios
  beforeEach(() => {
    cy.visit("/");
    cy.fixture("usuarios").then((datos) => {
      usuarios = datos
    })
  });

  it("Debe iniciar sesión correctamente con credenciales válidas", () => {
    cy.get('[data-test="username"]').type(usuarios.valido.usuario);
    cy.get('[data-test="password"]').type(usuarios.valido.clave);
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("Debe mostrar error con un usuario bloqueado", () => {
    cy.get('[data-test="username"]').type(usuarios.bloqueado.usuario);
    cy.get('[data-test="password"]').type(usuarios.bloqueado.clave);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out");
  });

  it("Debe cerrar sesión correctamente y redirigir al inicio", () => {
    cy.get('[data-test="username"]').type(usuarios.valido.usuario);
    cy.get('[data-test="password"]').type(usuarios.valido.clave);
    cy.get('[data-test="login-button"]').click();
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="logout-sidebar-link"]').click();
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});
