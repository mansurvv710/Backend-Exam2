const Joi = require("joi");

const validateExamResult = (examResult) => {
    const schema = Joi.object({
        exam_id: Joi.number().integer().min(1).max(2147483647).required(),
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        score: Joi.number().integer().min(0).required(),
        is_retake: Joi.boolean().required()
    });

    return schema.validate(examResult);
};

module.exports = { validateExamResult };
