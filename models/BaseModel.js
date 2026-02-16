export default class BaseModel {
    id;
    for = null; // Assign another model to allow nested routes.
    saveAsFormData = false; // Assign another model to allow nested routes.
    _filterParams = {};
    _includes = [];
    _queryParams = {};

    /**
     * The endpoint for the model
     */
    static get endpoint() {
        throw new Error('No endpoint defined in the model.');
    }

    static get basePermissionName() {
        return null;
    }

    get canView() {
        return this.hasPermission('view');
    }

    get canShow() {
        return this.hasPermission('show');
    }

    get canCreate() {
        return this.hasPermission('create');
    }

    get canUpdate() {
        return this.hasPermission('update');
    }

    get canDelete() {
        return this.hasPermission('delete');
    }

    /**
     * Primary key of this model.
     * @returns {*}
     */
    get primaryField() {
        return this.id;
    }

    /**
     * Check if the current user has permission to perform the given action.
     * @param action
     * @returns {Boolean|boolean}
     */
    hasPermission(action) {
        if (!this.constructor.basePermissionName) {
            return true;
        }

        return useAuth().hasPermissions(
            this.constructor.basePermissionName + '.' + action
        );
    }

    /**
     * Create a new instance of the model
     */
    api() {
        let prefix = '';
        if (this.for) {
            prefix += this.for.constructor.endpoint + '/';

            if (this.for.id) {
                prefix += this.for.id + '/';
            }
        }

        return useApiClient(prefix + this.constructor.endpoint);
    }

    /**
     * Set filters for the query
     * @param filters
     */
    filters(filters) {
        this._filterParams = filters;
        return this;
    }

    /**
     * Include relations for the query
     * @param items
     */
    includes(items) {
        this._includes.push(...(Array.isArray(items) ? items : [items]));

        return this;
    }

    /**
     * Include relations for the query
     * @param key
     * @param value
     */
    queryParams(key, value) {
        this._queryParams[key] = value;

        return this;
    }

    /**
     * Fetch all data from the API
     * @param props
     * @returns {Promise<unknown>}
     */
    index(...props) {
        return new Promise((resolve) => {
            let params = props[1];
            params = useDefaultsDeep({ filters: this._filterParams }, params);
            params = useDefaultsDeep(
                {
                    include: Array.isArray(this._includes)
                        ? this._includes.join(',')
                        : this._includes,
                },
                params
            );

            Object.entries(this._queryParams).forEach(([key, value]) => {
                params[key] = value;
            });

            this.api()
                .index(props[0], params)
                .then((result) => {
                    result.data = result.data.map((data) => {
                        return this.fromJson(data);
                    });

                    resolve(result);
                });
        });
    }

    /**
     * Save the current instance to the API
     * @returns {Promise<unknown>}
     */
    save() {
        let data = { ...this };
        if (this.saveAsFormData) {
            data = this.transformToFormData(data);
        }

        if (this.primaryField) {
            return new Promise((resolve, reject) => {
                this.api()
                    .update(this.primaryField, data)
                    .then((result) => {
                        resolve(this.fromJson(result.data));
                    })
                    .catch((err) => reject(err));
            });
        }

        return new Promise((resolve, reject) => {
            this.api()
                .create(data)
                .then((result) => {
                    resolve(this.fromJson(result.data));
                })
                .catch((err) => reject(err));
        });
    }

    /**
     * Delete the current instance from the
     * @param id
     * @returns {Promise<unknown>}
     */
    delete(id = null) {
        id = id || this.id;

        return new Promise((resolve) => {
            this.api()
                .delete(id)
                .then((result) => {
                    resolve(result);
                });
        });
    }

    /**
     * Fetch a single instance from the API
     * @param id
     * @returns {Promise<unknown>}
     */
    show(id = null) {
        id = id || this.primaryField;

        return new Promise((resolve) => {
            let params = {};

            if (this._includes.length > 0) {
                params = useDefaultsDeep(
                    { 'include[]': this._includes },
                    params
                );
            }

            Object.entries(this._queryParams).forEach(([key, value]) => {
                params[key] = value;
            });

            this.api()
                .show(id, params)
                .then((result) => {
                    resolve(this.fromJson(result.data));
                });
        });
    }

    /**
     * Fetch a resource from the API
     * @param path
     * @param method
     * @param body
     * @returns {Promise<unknown>}
     */
    request(path, method, body) {
        return new Promise((resolve, reject) => {
            this.api()
                .request(path, method, body)
                .then((result) => {
                    resolve(result);
                })
                .catch((err) => reject(err));
        });
    }

    /**
     * Checks whether a given instance is a subclass of the provided parent class.
     * This helps ensure we only call fromJson on proper BaseModel subclasses.
     * @param childClass
     * @param parentClass
     * @returns {boolean}
     */
    isSubclassOf(childClass, parentClass) {
        if (!childClass) {
            return false;
        }

        return childClass instanceof parentClass;
    }

    /**
     * Converts raw JSON data into a properly instantiated model,
     * including nested models and arrays of models, based on the jsonMappings.
     *
     * @param {Object} data - The raw JSON data to map into the model.
     * @returns {BaseModel} - A new instance of the model with all mappings applied.
     */
    fromJson(data) {
        const instance = new this.constructor();
        const mappings = this.constructor.jsonMappings || {};

        for (const [key, ModelClass] of Object.entries(mappings)) {
            const rawValue = data?.[key];
            const newModelClass = new ModelClass();

            if (rawValue === null || rawValue === undefined) {
                // Leave null or undefined values as-is
                data[key] = null;
            } else if (Array.isArray(rawValue)) {
                // Check if ModelClass instances are subclassed from BaseModel
                if (this.isSubclassOf(newModelClass, BaseModel)) {
                    // Map each item in the array to a new model instance
                    data[key] = rawValue.map((item) =>
                        item ? newModelClass.fromJson(item) : item
                    );
                } else {
                    // If not a model, leave the array untouched
                    data[key] = rawValue;
                }
            } else if (typeof rawValue === 'object') {
                if (this.isSubclassOf(newModelClass, BaseModel)) {
                    // Map single object to a model instance
                    data[key] = newModelClass.fromJson(rawValue);
                } else {
                    // If not a model, assign the raw object
                    data[key] = rawValue;
                }
            }
        }

        // Assign all properties (including primitives and parsed models) to the instance
        Object.assign(instance, data);
        return instance;
    }

    transformToFormData(data, formData = new FormData(), parentKey = null) {
        const customData = { ...data };

        useForEach(customData, (value, key) => {
            if (value === null) return;
            let formattedKey = useIsEmpty(parentKey)
                ? key
                : `${parentKey}[${key}]`;

            if (value instanceof File) {
                formData.set(formattedKey, value);
            } else if (value instanceof Array) {
                useForEach(value, (element, index) => {
                    let arrayKey = `${formattedKey}[${index}]`;
                    if (element instanceof File) {
                        formData.append(`${formattedKey}[]`, element);
                    } else {
                        this.transformToFormData(element, formData, arrayKey);
                    }
                });
            } else if (value instanceof Date) {
                formData.set(formattedKey, value.toISOString());
            } else if (typeof value === 'boolean') {
                formData.set(formattedKey, value ? '1' : '0');
            } else if (value instanceof Object) {
                this.transformToFormData(value, formData, formattedKey);
            } else {
                formData.set(formattedKey, value);
            }
        });

        return formData;
    }
}
