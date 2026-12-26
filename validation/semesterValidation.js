const Joi = require("joi");

const validateSemester = (semester) => {
    const schema = Joi.object({
        name: Joi.string().max(30).required(),
        start_date: Joi.date().required(),
        end_date: Joi.date().required()
    }).custom((value, helpers) => {
        if (new Date(value.end_date) < new Date(value.start_date)) {
            return helpers.message({ custom: "End date must be on or after start date" });
        }
        return value;
    });

    return schema.validate(semester);
};

module.exports = { validateSemester };
