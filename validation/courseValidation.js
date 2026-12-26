const Joi = require("joi");

const validateCourse = (course) => {
    const schema = Joi.object({
        department_id: Joi.number().integer().min(1).max(2147483647).required(),
        code: Joi.string().max(15).required(),
        name: Joi.string().max(120).required(),
        credits: Joi.number().integer().min(1).max(30).required(),
        description: Joi.string().allow(null)
    });

    return schema.validate(course);
};

module.exports = { validateCourse };
