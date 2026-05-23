import BaseModel from '~/models/BaseModel.js';

export default class Registration extends BaseModel {
    id = null;
    uuid = null;
    name = '';
    email = '';
    user_id = null;
    event_id = null;

    static getEntityName() {
        return 'registration';
    }

    static get endpoint() {
        return 'registrations';
    }
}
