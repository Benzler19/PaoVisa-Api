const pool = require("../db");
const handler = require("../handler/attachment_handler");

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

let createByLeave = async (req) => {
  try {
    let result = await pool.query(
      handler.getSqlCreateByLeave(req),
      handler.getValuesCreateByLeave(req)
    );
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let viewByLeave = async (req) => {
  try {
    const key = req.body.ref_uuid;
    const result = await pool.query(handler.getSqlViewByLeave(), [key]);
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let viewBySignature = async (req) => {
  try {
    const key = req.body.ref_uuid;
    const result = await pool.query(handler.getSqlViewBySignature(), [key]);
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let viewByProfile = async (req) => {
  try {
    const key = req.body.ref_uuid;
    const result = await pool.query(handler.getSqlViewByProfile(), [key]);
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message);
  }
};

let createByEmployee = async (req) => {
  try {
    let result = await pool.query(
      handler.getSqlCreateByEmployee(req),
      handler.getValuesCreateByEmployee(req)
    );
    return result.rows;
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
  createByLeave,
  viewByLeave,
  viewBySignature,
  viewByProfile,
  createByEmployee,
};
