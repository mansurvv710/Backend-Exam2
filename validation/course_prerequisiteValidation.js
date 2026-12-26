const Joi = require("joi");

const validateCoursePrerequisite = (coursePrerequisite) => {
    const schema = Joi.object({
        course_id: Joi.number().integer().min(1).max(2147483647).required(),
        prerequisite_id: Joi.number().integer().min(1).max(2147483647).required()
    });

    return schema.validate(coursePrerequisite);
};

module.exports = { validateCoursePrerequisite };
