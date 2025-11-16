import { AuthPage } from "../../helpers/auth.page"

describe('Тесты авторизации', () => {
  const pageAuth = new AuthPage();

  beforeEach(() => {
    cy.visit('/');
    cy.intercept('POST', 'https://api.staya.dog/v1/auth/login/').as('postAuth');
   
  });


  it.only('Авторизацция с корректным логином и паролем', () => {
   
    pageAuth.typeInField(0, Cypress.env().login);
    pageAuth.typeInField(1, Cypress.env().password);
    pageAuth.clickButton("buttonEnter");
    cy.wait('@postAuth').its('response.statusCode').should('eq', 200);
  });


  it('Авторизацция с пустыми логином и паролем', () => {
    pageAuth.clickButton('buttonEnter')
    cy.wait('@getProfile');
  });


  it('Авторизацция с некорректным  паролем', () => {
    pageAuth.typeInField(0, Cypress.env().login);
    pageAuth.typeInField(1, 'test90');
    pageAuth.clickButton('buttonEnter')
    pageAuth.checkElemText("errorText", "Невозможно войти с предоставленными учетными данными.", 2);
    cy.wait('@postAuth').its('response.statusCode').should('eq', 400);
  });

  [
    ["Авторизацция с корректным логином и паролем", Cypress.env().login],
    ["Авторизацция с пустыми логином и паролем", "{backspace}", "{backspace"],
    ["Авторизацция с некорректным  паролем", Cypress.env().login, 'test90'],
  ].forEach((type) => {
    it(type[0], { tags: '@smoke' }, () => {
      pageAuth.typeInField(0, type[1]);
      pageAuth.typeInField(1, type[2]);
      pageAuth.clickButton('buttonEnter');
    })
  })


})