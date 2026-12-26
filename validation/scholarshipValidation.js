const Joi = require("joi");

const validateScholarship = (scholarship) => {
    const schema = Joi.object({
        name: Joi.string().max(100).required(),
        monthly_amount: Joi.number().min(0).max(9999999999.99).required(),
        min_gpa: Joi.number().min(0).max(5).allow(null)
    });

    return schema.validate(scholarship);
};

module.exports = { validateScholarship };
