const pool = require("../db");
const handler = require("../handler/leave_handler");

let create = async (req) => {
  try {
    let result = await pool.query(
      handler.getSqlCreate(req),
      handler.getValuesCreate(req)
    );
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let list = async (req) => {
  try {
    let result = await pool.query(handler.getSqlList(req));
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let edit = async (req) => {
  try {
    const result = await pool.query(
      handler.getSqlEdit(req),
      handler.getValuesEdit(req)
    );
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let del = async (req) => {
  try {
    const result = await pool.query(
      handler.getSqlDelete(),
      handler.getValuesDelete(req)
    );
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let view = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlView(), [key]);
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let dropdown = async (req) => {
  try {
    let result = await pool.query(handler.getSqlDropdown(req));
    return handler.toDropdown(result.rows);
  } catch (e) {
    throw new Error(e.message);
  }
};

let listwaitfromlead = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlListWaitFromLead(), [key]);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let listwaitfromdirector = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlListWaitFromDirector(), [key]);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let listwaitfrompresident = async (req) => {
  try {
    let result = await pool.query(handler.getSqlListWaitFromPresident(req));
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let listwaitfromadminofficer = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlListWaitFromAdminofficer(), [key]);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};
let dayofleave = async (req) => {
  try {
    const result = await pool.query(handler.getSqlDayOfLeave(req.body));
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let listById = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlListById(), [key]);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let viewLatestLeave = async (req) => {
  try {
    const key = req.body.primaryKey;
    const result = await pool.query(handler.getSqlViewLatestLeave(req.body), [key]);
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  list,
  create,
  edit,
  view,
  del,
  dropdown,
  listwaitfromlead,
  listwaitfromdirector,
  listwaitfrompresident,
  listwaitfromadminofficer,
  dayofleave,
  listById,
  viewLatestLeave
};
