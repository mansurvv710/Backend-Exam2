const getPagination = (req) => {
    const parsePositive = (value, fallback) => {
        const number = Number.parseInt(value, 10);
        return Number.isInteger(number) && number > 0 ? number : fallback;
    };

    const limit = Math.min(parsePositive(req.query.limit, 50), 100);
    const page = parsePositive(req.query.page, 1);
    let offset = (page - 1) * limit;

    if (req.query.offset !== undefined) {
        const parsedOffset = Number.parseInt(req.query.offset, 10);
        if (Number.isInteger(parsedOffset) && parsedOffset >= 0) {
            offset = parsedOffset;
        }
    }

    return { limit, offset };
};

const findAllWithPagination = async (model, options, req) => {
    const { limit, offset } = getPagination(req);
    return model.findAll({
        order: [["id", "ASC"]],
        ...options,
        limit,
        offset
    });
};

module.exports = { findAllWithPagination };
