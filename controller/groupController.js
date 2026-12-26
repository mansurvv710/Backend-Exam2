const { Group, Program, Teacher } = require("../model");
const { validateGroup } = require("../validation/groupValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const groupInclude = [
    { model: Program, as: "program" },
    { model: Teacher, as: "curator" }
];

exports.createGroup = async (req, res) => {
    const { error, value } = validateGroup(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const program = await Program.findByPk(value.program_id);
        if (!program) return res.status(404).send("Program not found");

        if (value.curator_id) {
            const curator = await Teacher.findByPk(value.curator_id);
            if (!curator) return res.status(404).send("Teacher not found");
        }

        const group = await Group.create(value);
        res.status(201).send(group);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getGroups = async (req, res) => {
    try {
        const groups = await findAllWithPagination(Group, { include: groupInclude }, req);
        res.status(200).send(groups);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getGroupById = async (req, res) => {
    try {
        const group = await Group.findByPk(req.params.id, { include: groupInclude });
        if (!group) return res.status(404).send("Group not found");
        res.status(200).send(group);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateGroup = async (req, res) => {
    const { error, value } = validateGroup(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const group = await Group.findByPk(req.params.id);
        if (!group) return res.status(404).send("Group not found");

        const program = await Program.findByPk(value.program_id);
        if (!program) return res.status(404).send("Program not found");

        if (value.curator_id) {
            const curator = await Teacher.findByPk(value.curator_id);
            if (!curator) return res.status(404).send("Teacher not found");
        }

        await group.update(value);
        res.status(200).send(group);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteGroup = async (req, res) => {
    try {
        const group = await Group.findByPk(req.params.id);
        if (!group) return res.status(404).send("Group not found");
        const groupData = group.toJSON();
        await group.destroy();
        res.status(200).send(groupData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchGroups = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const groups = await findAllWithPagination(Group, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { language: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: groupInclude
        }, req);
        res.status(200).send(groups);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
