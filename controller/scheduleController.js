const { Schedule, CourseOffering, Room } = require("../model");
const { validateSchedule } = require("../validation/scheduleValidation");
const { Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const scheduleInclude = [
    { model: CourseOffering, as: "offering" },
    { model: Room, as: "room" }
];

exports.createSchedule = async (req, res) => {
    const { error, value } = validateSchedule(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const room = await Room.findByPk(value.room_id);
        if (!room) return res.status(404).send("Room not found");

        const conflictWhere = {
            week_day: value.week_day,
            start_time: { [Op.lt]: value.end_time },
            end_time: { [Op.gt]: value.start_time }
        };

        const roomConflict = await Schedule.findOne({
            where: { ...conflictWhere, room_id: value.room_id }
        });
        if (roomConflict) return res.status(400).send("Room is already booked at this time");

        const offeringConflict = await Schedule.findOne({
            where: { ...conflictWhere, offering_id: value.offering_id }
        });
        if (offeringConflict) return res.status(400).send("Course offering already has a schedule at this time");

        const schedule = await Schedule.create(value);
        res.status(201).send(schedule);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getSchedules = async (req, res) => {
    try {
        const schedules = await findAllWithPagination(Schedule, { include: scheduleInclude }, req);
        res.status(200).send(schedules);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getScheduleById = async (req, res) => {
    try {
        const schedule = await Schedule.findByPk(req.params.id, { include: scheduleInclude });
        if (!schedule) return res.status(404).send("Schedule not found");
        res.status(200).send(schedule);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateSchedule = async (req, res) => {
    const { error, value } = validateSchedule(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const schedule = await Schedule.findByPk(req.params.id);
        if (!schedule) return res.status(404).send("Schedule not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const room = await Room.findByPk(value.room_id);
        if (!room) return res.status(404).send("Room not found");

        const conflictWhere = {
            week_day: value.week_day,
            start_time: { [Op.lt]: value.end_time },
            end_time: { [Op.gt]: value.start_time },
            id: { [Op.ne]: schedule.id }
        };

        const roomConflict = await Schedule.findOne({
            where: { ...conflictWhere, room_id: value.room_id }
        });
        if (roomConflict) return res.status(400).send("Room is already booked at this time");

        const offeringConflict = await Schedule.findOne({
            where: { ...conflictWhere, offering_id: value.offering_id }
        });
        if (offeringConflict) return res.status(400).send("Course offering already has a schedule at this time");

        await schedule.update(value);
        res.status(200).send(schedule);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteSchedule = async (req, res) => {
    try {
        const schedule = await Schedule.findByPk(req.params.id);
        if (!schedule) return res.status(404).send("Schedule not found");
        const scheduleData = schedule.toJSON();
        await schedule.destroy();
        res.status(200).send(scheduleData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchSchedules = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const schedules = await findAllWithPagination(Schedule, {
            where: {
                [Op.or]: [
                    where(cast(col("Schedule.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Schedule.offering_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Schedule.room_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Schedule.week_day"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Schedule.start_time"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Schedule.end_time"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: scheduleInclude
        }, req);
        res.status(200).send(schedules);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
