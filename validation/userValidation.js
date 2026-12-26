const Joi = require("joi");

const validateUserRegistration = (user) => {
    const schema = Joi.object({
        name: Joi.string().trim().min(2).max(100).required(),
        email: Joi.string().trim().email().max(120).required(),
        password: Joi.string()
            .min(8)
            .max(100)
            .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
            .required()
            .messages({
                "string.min": "Password must be at least 8 characters long",
                "string.pattern.base": "Password must include at least one uppercase letter, one lowercase letter and one number"
            }),
        role: Joi.string().valid("admin", "teacher", "student")
    });

    return schema.validate(user);
};

const validateUserLogin = (user) => {
    const schema = Joi.object({
        email: Joi.string().trim().email().max(120).required(),
        password: Joi.string().max(100).required()
    });

    return schema.validate(user);
};

module.exports = { validateUserRegistration, validateUserLogin };
