describe('paginado', () => {

    beforeEach(() => {

        cy.login();

        cy.visit('http://localhost:3000/productos');

    });

    it("pagina", () => {
        //verifico que todos los componentes funcionen como deberian
        cy.get('.productos-grid').should('be.visible');

        cy.get('.productos-grid').children().should('have.length', 12);

        cy.get('aside.sidebar').should('be.visible');
        cy.get('h4.filters-title').should('contain', 'Filtros');

        cy.get('.apply-btn').should('be.visible').and('contain', 'Aplicar');
        cy.get('button.clear-btn').should('be.visible').and('contain', 'Limpiar');

        cy.get('nav[aria-label="pagination navigation"]').should('be.visible');
    })

    it('debería cambiar a la página 2 y mostrar la "Mouse Logitech', () => {

        cy.get('.productos-grid').should('be.visible');

        cy.get('nav[aria-label="pagination navigation"]')
            .contains('button', '2')
            .click();

        cy.url().should('include', 'page=2');

        const primerProductoPag2 = cy.get('.productos-grid .MuiCard-root').first();

        primerProductoPag2
            .find('img')
            .should('have.attr', 'src', 'http://localhost:3001/media/mouseGamerLogitech.jpg');

    });

    it('debería navegar a la página de detalle del producto', () => {

        cy.get('.productos-grid').should('be.visible');

        const novenaCard = cy.get('.productos-grid .MuiCard-root:nth-child(9)');

        novenaCard.contains('button', 'Ver producto').click();

        cy.url().should('include', '/productos/68fd5fa7051fad5c19715c93');

        cy.get('.producto-nombre').should('be.visible');
        cy.get('.producto-precio').should('be.visible');
        cy.get('.producto-description').should('be.visible');
        cy.get('.producto-categoria').should('be.visible');
    });


})