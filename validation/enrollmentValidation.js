const Joi = require("joi");

const validateEnrollment = (enrollment) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        offering_id: Joi.number().integer().min(1).max(2147483647).required(),
        enrolled_at: Joi.date().required(),
        final_grade: Joi.number().integer().min(0).max(100).allow(null)
    });

    return schema.validate(enrollment);
};

module.exports = { validateEnrollment };
