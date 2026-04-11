import BaseModel from '~/models/BaseModel.js';

export default class Event extends BaseModel {
    // Fields
    id = null;
    slug = '';
    title = '';
    description = '';
    start_date = null;
    end_date = null;
    location = '';
    image_url = '';
    created_at = null;
    updated_at = null;
    deleted_at = null;

    static getEntityName() {
        return 'event';
    }

    static get endpoint() {
        return 'events';
    }
}
