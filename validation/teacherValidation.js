const Joi = require("joi");

const validateTeacher = (teacher) => {
    const schema = Joi.object({
        department_id: Joi.number().integer().min(1).max(2147483647).required(),
        supervisor_id: Joi.number().integer().min(1).max(2147483647).allow(null),
        first_name: Joi.string().max(50).required(),
        last_name: Joi.string().max(50).required(),
        academic_degree: Joi.string().max(30).allow(null),
        email: Joi.string().email().max(120).required(),
        phone_number: Joi.string().max(20).allow(null),
        hire_date: Joi.date().required(),
        salary: Joi.number().min(0).max(9999999999.99).required()
    });

    return schema.validate(teacher);
};

module.exports = { validateTeacher };
