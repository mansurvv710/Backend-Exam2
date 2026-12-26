const Joi = require("joi");

const validateBookLoan = (bookLoan) => {
    const schema = Joi.object({
        book_id: Joi.number().integer().min(1).max(2147483647).required(),
        student_id: Joi.number().integer().min(1).max(2147483647).required(),
        borrowed_at: Joi.date().required(),
        due_date: Joi.date().required(),
        returned_at: Joi.date().allow(null)
    }).custom((value, helpers) => {
        if (new Date(value.due_date) < new Date(value.borrowed_at)) {
            return helpers.message({ custom: "Due date must be on or after borrowed date" });
        }
        if (value.returned_at && new Date(value.returned_at) < new Date(value.borrowed_at)) {
            return helpers.message({ custom: "Returned date must be on or after borrowed date" });
        }
        return value;
    });

    return schema.validate(bookLoan);
};

module.exports = { validateBookLoan };
