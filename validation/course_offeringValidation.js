const Joi = require("joi");

const validateCourseOffering = (courseOffering) => {
    const schema = Joi.object({
        course_id: Joi.number().integer().min(1).max(2147483647).required(),
        semester_id: Joi.number().integer().min(1).max(2147483647).required(),
        teacher_id: Joi.number().integer().min(1).max(2147483647).required(),
        max_students: Joi.number().integer().min(1).max(1000).required()
    });

    return schema.validate(courseOffering);
};

module.exports = { validateCourseOffering };
