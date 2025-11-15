<<<<<<< HEAD
const { jwtDecode } = require("jwt-decode");
Cypress.Commands.add('login', (email = 'EMAIL_ELIMINADO', password = 'PASSWORD_ELIMINADA') => {
  

  cy.session([email, password], () => {

    cy.request({
      method: 'POST',
      
      url: 'http://localhost:3001/login', 
      
      body: { 
        email: email, 
        password: password 
      },
    }).then((resp) => {

    const token = resp.body.token;

     const payload = jwtDecode(token)

      window.localStorage.setItem('userToken', token);
      window.localStorage.setItem('userId', payload.id || payload.sub);
    });
  });
});
=======
// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
>>>>>>> b61da9e43dc01b4a16c33431e8e2ed7a11820899
