import { locators } from './locators.json';

export class BasePage {
    constructor() {
        this.base = locators;
    }

    get inpytFrom() {
        return cy.get(this.base.inpyt_From);
    }
    /**
     * Метод для ввода тета в поле 
     * @param {number} index - индекс поля для ввода 
     * @param {string} text - вводимый текст
     */


    typeInFrom(index, text) {
        this.inputField.eg(index).scrollIntoView().clear().type(text)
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