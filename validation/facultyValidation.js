const Joi = require("joi");

const validateFaculty = (faculty) => {
    const schema = Joi.object({
        name: Joi.string().max(100).required(),
        dean_name: Joi.string().max(100).allow(null),
        phone_number: Joi.string().max(20).allow(null),
        founded_year: Joi.number().integer().min(1000).max(new Date().getFullYear()).allow(null)
    });

    return schema.validate(faculty);
};

module.exports = { validateFaculty };
