const Joi = require("joi");

const validateLesson = (lesson) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().min(1).max(2147483647).required(),
        room_id: Joi.number().integer().min(1).max(2147483647).allow(null),
        lesson_date: Joi.date().required(),
        topic: Joi.string().max(200).required(),
        lesson_type: Joi.string().max(20).required()
    });

    return schema.validate(lesson);
};

module.exports = { validateLesson };
