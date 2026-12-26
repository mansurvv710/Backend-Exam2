const validateId = (req, res, next, id) => {
    const number = Number(id);
    if (!/^\d+$/.test(id) || number < 1 || number > 2147483647) {
        return res.status(400).send("Invalid ID");
    }
    next();
};

module.exports = validateId;
