const Joi = require("joi");

const validateDepartment = (department) => {
    const schema = Joi.object({
        faculty_id: Joi.number().integer().min(1).max(2147483647).required(),
        name: Joi.string().max(100).required(),
        phone_number: Joi.string().max(20).allow(null)
    });

    return schema.validate(department);
};

module.exports = { validateDepartment };
