const Joi = require("joi");

const validateTuitionPayment = (tuitionPayment) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        semester_id: Joi.number().integer().min(1).max(2147483647).required(),
        amount: Joi.number().min(0).max(9999999999.99).required(),
        method: Joi.string().max(20).required(),
        paid_at: Joi.date().required()
    });

    return schema.validate(tuitionPayment);
};

module.exports = { validateTuitionPayment };
