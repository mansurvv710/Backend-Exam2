const Joi = require("joi");

const validateSubmission = (submission) => {
    const schema = Joi.object({
        assignment_id: Joi.number().integer().min(1).max(2147483647).required(),
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        submitted_at: Joi.date().required(),
        file_url: Joi.string().max(255).allow(null),
        score: Joi.number().integer().min(0).allow(null)
    });

    return schema.validate(submission);
};

module.exports = { validateSubmission };
