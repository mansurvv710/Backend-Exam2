const Joi = require("joi");

const validateAssignment = (assignment) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().min(1).max(2147483647).required(),
        title: Joi.string().max(150).required(),
        description: Joi.string().allow(null),
        deadline: Joi.date().required(),
        max_score: Joi.number().integer().min(1).max(1000).required()
    });

    return schema.validate(assignment);
};

module.exports = { validateAssignment };
