const Joi = require("joi");

const validateStudentScholarship = (studentScholarship) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        scholarship_id: Joi.number().integer().min(1).max(2147483647).required(),
        semester_id: Joi.number().integer().min(1).max(2147483647).required(),
        awarded_at: Joi.date().required()
    });

    return schema.validate(studentScholarship);
};

module.exports = { validateStudentScholarship };
