const Joi = require("joi");

const validateStudentParent = (studentParent) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        parent_id: Joi.number().integer().min(1).max(2147483647).required(),
        relation: Joi.string().max(20).required()
    });

    return schema.validate(studentParent);
};

module.exports = { validateStudentParent };
