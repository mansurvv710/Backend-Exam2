const Joi = require("joi");

const validateExam = (exam) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().min(1).max(2147483647).required(),
        room_id: Joi.number().integer().min(1).max(2147483647).required(),
        exam_type: Joi.string().max(20).required(),
        exam_date: Joi.date().required(),
        max_score: Joi.number().integer().min(1).max(1000).required()
    });

    return schema.validate(exam);
};

module.exports = { validateExam };
