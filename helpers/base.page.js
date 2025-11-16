import { locators } from './locators.json';

export class BasePage {
    constructor() {
        this.base = locators;
    }

    get inputField() {
        return cy.get(this.base.input_Field);
    }
    /**
     * Метод для ввода тета в поле 
     * @param {number} index - индекс поля для ввода 
     * @param {string} text - вводимый текст
     */


    typeInField(index, text) {
        this.inputField.eq(index).scrollIntoView().clear().type(text)
    }

    /**
     * Метод для клика на элемент
     * @param {string} getter - где метод необходимого элемента 
     * @param {number} index - порядковый индекс элемента 
     */

    clickButton(getter, index = 0) {
        this[getter].eq(index).scrollIntoView().click();
    }

    
}