describe("Módulo de Carrito de Compras - SauceDemo", () => {
    beforeEach(() => {
        cy.visit("/");
        cy.fixture("usuarios").then((datos) => {
            cy.get('[data-test="username"]').type(datos.valido.usuario);
            cy.get('[data-test="password"]').type(datos.valido.clave);
            cy.get('[data-test="login-button"]').click();
        })
    });

  it("Debe agregar un producto y actualizar el contador del carrito", () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').should("have.text", "1");
  });

  it("Debe eliminar un producto y actualizar el contador del carrito", () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').should('be.empty');
  });

  it("Debe agregar múltiples productos y actualizar el contador del carrito", () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    cy.get('[data-test="shopping-cart-link"]').should("have.text", "3");
  });

    
  it("Debe mostrar el detalle correcto del producto dentro del carrito", () => {
    cy.get('[data-test="inventory-item-name"]').first().invoke("text").as("nombreEsperado");
    cy.get('[data-test="inventory-item-price"]').first().invoke("text").as("precioEsperado");
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should("include", "/cart.html");
    cy.get("@nombreEsperado").then((nombre) => {
      cy.get('[data-test="inventory-item-name"]').should("have.text", nombre);
    });
    cy.get("@precioEsperado").then((precio) => {
      cy.get('[data-test="inventory-item-price"]').should("have.text", precio);
    });
  });
});