import BaseModel from '~/models/BaseModel.js';

export default class Register extends BaseModel {
    name = '';
    email = '';
    event_id = null;

    static getEntityName() {
        return 'registration';
    }

    static get endpoint() {
        return 'register';
    }
}
