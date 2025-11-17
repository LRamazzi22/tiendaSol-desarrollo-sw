const { jwtDecode } = require("jwt-decode");

Cypress.Commands.add('login', (email = 'EMAIL_ELIMINADO', password = 'PASSWORD_ELIMINADA') => {
    cy.session(
        [email, password],
        () => {
            cy.request({
                method: 'POST',
                url: 'http://localhost:3001/login',
                body: {
                    email: email,
                    password: password
                },
            }).then((resp) => {
                const token = resp.body.token;
                const payload = jwtDecode(token);

                window.localStorage.setItem('userToken', token);
                window.localStorage.setItem('userId', payload.id || payload.sub);
            });
        }, {
            validate() {
                cy.window().then((win) => {
                    const token = win.localStorage.getItem('userToken');
                    expect(token).to.exist;
                });
            }
        }
    );
});