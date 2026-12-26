const Joi = require("joi");

const validateRoom = (room) => {
    const schema = Joi.object({
        building_id: Joi.number().integer().min(1).max(2147483647).required(),
        room_number: Joi.string().max(10).required(),
        capacity: Joi.number().integer().min(1).max(1000).required(),
        room_type: Joi.string().max(20).required(),
        has_projector: Joi.boolean().required()
    });

    return schema.validate(room);
};

module.exports = { validateRoom };
