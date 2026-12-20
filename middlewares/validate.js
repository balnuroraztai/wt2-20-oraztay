function validate(schema) {
    return function (req, res, next) {
        const errors = {};
        const values = {};

        for (const [field, rules] of Object.entries(schema)) {
            let value = req.body?.[field];

            if (typeof value === 'string') {
                value = value.trim();
            }

            if (value === undefined || value === null || value === '') {
                if (rules.required) {
                    errors[field] = `${field} is required`;
                }
                continue;
            }

            switch (rules.type) {
                case 'string':
                    if (typeof value !== 'string') {
                        errors[field] = `${field} must be a string`;
                    }
                    break;

                case 'number':
                case 'integer':
                    if (
                        typeof value !== 'string' &&
                        typeof value !== 'number'
                    ) {
                        errors[field] = `${field} must be a number`;
                        break;
                    }

                    value = Number(value);

                    if (!Number.isFinite(value)) {
                        errors[field] = `${field} must be a number`;
                    } else if (
                        rules.type === 'integer' &&
                        !Number.isInteger(value)
                    ) {
                        errors[field] = `${field} must be an integer`;
                    }
                    break;

                case 'date':
                    if (
                        typeof value !== 'string' ||
                        Number.isNaN(Date.parse(value))
                    ) {
                        errors[field] = `${field} must be a valid date`;
                    }
                    break;

                case 'enum':
                    if (!rules.values.includes(value)) {
                        errors[field] = `${field} has an invalid value`;
                    }
                    break;
            }

            if (!errors[field]) {
                const size = typeof value === 'string'
                    ? value.length
                    : value;

                if (rules.min !== undefined && size < rules.min) {
                    errors[field] = `${field} must be at least ${rules.min}`;
                }

                if (rules.max !== undefined && size > rules.max) {
                    errors[field] = `${field} must not exceed ${rules.max}`;
                }
            }

            values[field] = value;
        }

        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed');

            error.status = 400;
            error.code = 'ValidationError';
            error.errors = errors;

            return next(error);
        }

        req.validatedBody = values;

        next();
    };
}

module.exports = validate;