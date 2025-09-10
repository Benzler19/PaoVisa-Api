const pool = require("../db");
const handler = require("../handler/bureaus_handler");


let dropdown = async (req) => {
    try {
        let result = await pool.query(handler.getSqlDropdown(req));
        return handler.toDropdown(result.rows);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = { dropdown };
