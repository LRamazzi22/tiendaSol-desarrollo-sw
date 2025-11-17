describe('paginado', () => {

    beforeEach(() => {

        cy.login();

        cy.visit('http://localhost:3000/productos');

    });
    it("pagina", () => {

        const productosGrid = cy.get(
            ".productos-wrapper .productos-grid"
        );

        productosGrid.children().should("have.length", 12)

        const botonPagina2 = cy.get(
                'nav[aria-label="pagination navigation"]')
            .contains('button', '2')

        botonPagina2.click()
    })
})