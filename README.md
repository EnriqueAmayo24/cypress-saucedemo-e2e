# Automatización E2E con Cypress - SauceDemo

Proyecto de automatización de pruebas End-to-End (E2E) desarrollado con **Cypress** sobre la tienda virtual de práctica SauceDemo.

## Estructura del Proyecto

* `cypress/e2e/login.cy.js`: Pruebas de inicio de sesión válido, usuario bloqueado y cierre de sesión.
* `cypress/e2e/cart.cy.js`: Pruebas de agregar/eliminar productos, conteo dinámico y validación de detalles en el carrito.
* `cypress/e2e/checkout.cy.js`: Pruebas de flujo completo de compra y validación de campos obligatorios.
* `cypress/fixtures/`: Datos de prueba externalizados en formato JSON (`usuarios.json` y `cliente.json`).

## Cómo ejecutar las pruebas

1. Instalar dependencias: `npm install`
2. Ejecutar todas las pruebas: `npx cypress run`
