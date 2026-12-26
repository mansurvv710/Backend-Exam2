const Joi = require("joi");

const validateStudentProfile = (studentProfile) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        passport_series: Joi.string().max(10).allow(null),
        home_address: Joi.string().max(200).allow(null),
        city: Joi.string().max(60).allow(null),
        has_dormitory: Joi.boolean().required(),
        photo_url: Joi.string().max(255).allow(null)
    });

    return schema.validate(studentProfile);
};

module.exports = { validateStudentProfile };
