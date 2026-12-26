const { Room, Building } = require("../model");
const { validateRoom } = require("../validation/roomValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const roomInclude = [
    { model: Building, as: "building" }
];

exports.createRoom = async (req, res) => {
    const { error, value } = validateRoom(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const building = await Building.findByPk(value.building_id);
        if (!building) return res.status(404).send("Building not found");

        const room = await Room.create(value);
        res.status(201).send(room);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getRooms = async (req, res) => {
    try {
        const rooms = await findAllWithPagination(Room, { include: roomInclude }, req);
        res.status(200).send(rooms);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getRoomById = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id, { include: roomInclude });
        if (!room) return res.status(404).send("Room not found");
        res.status(200).send(room);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateRoom = async (req, res) => {
    const { error, value } = validateRoom(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const room = await Room.findByPk(req.params.id);
        if (!room) return res.status(404).send("Room not found");

        const building = await Building.findByPk(value.building_id);
        if (!building) return res.status(404).send("Building not found");

        await room.update(value);
        res.status(200).send(room);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id);
        if (!room) return res.status(404).send("Room not found");
        const roomData = room.toJSON();
        await room.destroy();
        res.status(200).send(roomData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchRooms = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const rooms = await findAllWithPagination(Room, {
            where: {
                [Op.or]: [
                    { room_number: { [Op.iLike]: `%${query}%` } },
                    { room_type: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: roomInclude
        }, req);
        res.status(200).send(rooms);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
