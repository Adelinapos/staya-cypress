import { BasePage } from './base.page';
import {locators} from './locators.json'
import { BasePage } from './base.page';
export class AuthPage  extends BasePage {
    constructor () {
        super ();
        this.auht = locators.authorization 

    }
    get buttonEnterZ(){
        return cy.get(this.auht.btn_enter);
    }
}