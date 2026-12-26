const { Building } = require("../model");
const { validateBuilding } = require("../validation/buildingValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

exports.createBuilding = async (req, res) => {
    const { error, value } = validateBuilding(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const building = await Building.create(value);
        res.status(201).send(building);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getBuildings = async (req, res) => {
    try {
        const buildings = await findAllWithPagination(Building, {}, req);
        res.status(200).send(buildings);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getBuildingById = async (req, res) => {
    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");
        res.status(200).send(building);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateBuilding = async (req, res) => {
    const { error, value } = validateBuilding(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");

        await building.update(value);
        res.status(200).send(building);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteBuilding = async (req, res) => {
    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");
        const buildingData = building.toJSON();
        await building.destroy();
        res.status(200).send(buildingData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchBuildings = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const buildings = await findAllWithPagination(Building, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { address: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }, req);
        res.status(200).send(buildings);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
