const Joi = require("joi");

const validateSchedule = (schedule) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().min(1).max(2147483647).required(),
        room_id: Joi.number().integer().min(1).max(2147483647).required(),
        week_day: Joi.number().integer().min(1).max(7).required(),
        start_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/).required(),
        end_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/).required()
    }).custom((value, helpers) => {
        const toSeconds = (time) => {
            const parts = time.split(":").map(Number);
            return parts[0] * 3600 + parts[1] * 60 + (parts[2] || 0);
        };
        if (toSeconds(value.end_time) <= toSeconds(value.start_time)) {
            return helpers.message({ custom: "End time must be after start time" });
        }
        return value;
    });

    return schema.validate(schedule);
};

module.exports = { validateSchedule };
