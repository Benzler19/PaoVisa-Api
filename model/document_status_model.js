const pool = require("../db");
const handler = require("../handler/document_status_handler");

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
    handler.getRoWAuth(result.rows);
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
    const result = await pool.query(handler.getSqlView(req), [key]);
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

let statusdraftlist = async (req) => {
  try {
    let result = await pool.query(handler.getSqlListStatusDraft(req));
    handler.getRoWAuth(result.rows);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let statuswaitfromleadlist = async (req) => {
  try {
    let result = await pool.query(handler.getSqlListStatusWaitFromLead(req));
    handler.getRoWAuth(result.rows);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let statusleadapprove = async (req) => {
  try {
    let result = await pool.query(handler.getSqlListStatusLeadApprove(req));
    handler.getRoWAuth(result.rows);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let statusleaddisapproval = async (req) => {
  try {
    let result = await pool.query(handler.getSqlListStatusLeadDisapproval(req));
    handler.getRoWAuth(result.rows);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let statuswaitfromdirectorlist = async (req) => {
  try {
    let result = await pool.query(
      handler.getSqlListStatusWaitFromDirector(req)
    );
    handler.getRoWAuth(result.rows);
    return result.rows;
  } catch (e) {
    throw new Error(e.message);
  }
};

let statusdirectorapprove = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusDirectorApprove(req));
      handler.getRoWAuth(result.rows);
      return result.rows;
    } catch (e) {
      throw new Error(e.message);
    }
  };
  
  let statusdirectordisapproval = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusDirectorDisapproval(req));
      handler.getRoWAuth(result.rows);
      return result.rows;
    } catch (e) {
      throw new Error(e.message);
    }
  };

  let statuspresidentapprove = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusPresidentApprove(req));
      handler.getRoWAuth(result.rows);
      return result.rows;
    } catch (e) {
      throw new Error(e.message);
    }
  };
  
  let statuspresidentdisapproval = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusPresidentDisapproval(req));
      handler.getRoWAuth(result.rows);
      return result.rows;
    } catch (e) {
      throw new Error(e.message);
    }
  };

  let statuscomplete = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusComplete(req));
      handler.getRoWAuth(result.rows);
      return result.rows;
    } catch (e) {
      throw new Error(e.message);
    }
  };

  let statuscancel = async (req) => {
    try {
      let result = await pool.query(handler.getSqlListStatusCancel(req));
      handler.getRoWAuth(result.rows);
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
  statusdraftlist,
  statuswaitfromleadlist,
  statusleadapprove,
  statusleaddisapproval,
  statuswaitfromdirectorlist,
  statusdirectorapprove,
  statusdirectordisapproval,
  statuspresidentapprove,
  statuspresidentdisapproval,
  statuscomplete,
  statuscancel,
};
