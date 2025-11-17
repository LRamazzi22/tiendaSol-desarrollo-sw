describe("detail", () => {
    beforeEach(() => {

        cy.login();

        cy.visit('http://localhost:3000/productos/68fd5a132d5a984db23ac74a');

    });

    it("Toqueteo todo detail", () => {
        cy.wait(5000);
        cy.get('.producto-nombre').should('be.visible');
        cy.log('Página de detalle cargada');


        cy.get('body').then(($body) => {
            if ($body.find('.imagen-btn-right').length > 0) {
                cy.log('Interactuando con carrusel de imágenes');


                cy.get('.imagen-btn-right').click();


                cy.get('.imagen-indicadores button').eq(1).should('have.class', 'activo');


                cy.get('.imagen-btn-left').click();


                cy.get('.imagen-indicadores button').eq(0).should('have.class', 'activo');
            } else {
                cy.log('El producto tiene una sola imagen.');
            }
        });


        // --- 3. TOCAR EL SELECTOR DE CANTIDAD ---
        cy.log('Interactuando con selector de cantidad');

        // 1. Verificamos estado inicial
        //    Buscamos el botón [disabled] y verificamos que diga '1'
        cy.get('.comprar-container .MuiButton-root[disabled]')
            .should('be.visible')
            .and('contain', '1');

        // 2. Aumentamos cantidad
        cy.get('.comprar-container button').contains('+').click();

        // 3. Verificamos el nuevo estado
        //    ¡Volvemos a buscar el botón! Cypress reintentará este 'get'
        //    hasta que el 'should('contain', '2')' sea verdadero.
        cy.get('.comprar-container .MuiButton-root[disabled]')
            .should('be.visible')
            .and('contain', '2');

        // 4. Disminuimos cantidad
        cy.get('.comprar-container button').contains('-').click();

        // 5. Verificamos el estado final
        //    Volvemos a buscar el botón por tercera vez
        cy.get('.comprar-container .MuiButton-root[disabled]')
            .should('be.visible')
            .and('contain', '1');

        cy.log('Añadiendo al carrito');


        cy.get('body').then(($body) => {
            if ($body.find('button.comprar:contains("Añadir al carrito")').length > 0) {

                cy.get('button.comprar').contains('Añadir al carrito').click();
            } else {

                cy.get('button.en_carrito').should('be.visible');
                cy.log('El producto ya estaba en el carrito.');
            }
        });


        cy.get('.modal-overlay').should('be.visible');
        cy.get('.modal-text').should('contain', 'se agregó al carrito');


        cy.get('.modal-button-primary').contains('Aceptar').click();
        cy.get('.modal-overlay').should('not.exist');
    });

})