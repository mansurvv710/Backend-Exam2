const Joi = require("joi");

const validateLibraryBook = (libraryBook) => {
    const schema = Joi.object({
        title: Joi.string().max(200).required(),
        author: Joi.string().max(120).required(),
        isbn: Joi.string().max(20).allow(null),
        published_year: Joi.number().integer().min(1000).max(new Date().getFullYear()).allow(null),
        copies_total: Joi.number().integer().min(0).max(100000).required()
    });

    return schema.validate(libraryBook);
};

module.exports = { validateLibraryBook };
