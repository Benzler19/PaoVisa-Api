const mTools = require("../shared/tools/tools");
let getIndexCreate = (req) => {
  try {
    var data = toCreateModel(req);
    let indexList = [];
    Object.keys(data).forEach((key, index) => {
      indexList.push("$" + (index + 1));
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getIndexEdit = (req) => {
  try {
    var data = toEditModel(req);
    let indexList = [];
    Object.keys(data).forEach((key, index) => {
      indexList.push("$" + (index + 1));
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysCreate = (req) => {
  try {
    let keyList = [];
    keyList.push("address_table_uuid");
    keyList.push("contact_telephone");
    keyList.push("contact_email");
    keyList.push("employee_table_uuid");
    keyList.push("leave_table_uuid");
    keyList.push("description");
    keyList.push("ref_uuid");
    keyList.push("ref_type");
    keyList.push("is_primary");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
    let keyList = [];
    keyList.push("contact_table_uuid");
    keyList.push("address_table_uuid");
    keyList.push("contact_telephone");
    keyList.push("contact_email");
    keyList.push("employee_table_uuid");
    keyList.push("leave_table_uuid");
    keyList.push("description");
    keyList.push("ref_uuid");
    keyList.push("ref_type");
    keyList.push("is_primary");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlCreate = (req) => {
  try {
    const keys = getKeysCreate(req);
    const index = getIndexCreate(req);
    return (
      "INSERT INTO contact_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "UPDATE contact_table SET  is_active  =  $1  WHERE contact_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vw_contact_table_dropdown" 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE contact_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE contact_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    return "SELECT * FROM vm_contact_table_list" 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vm_contact_table_item WHERE contact_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.address_table_uuid);
    valuelist.push(data.contact_telephone);
    valuelist.push(data.contact_email);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    valuelist.push(data.is_primary);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesDelete = (req) => {
  try {
    const key = req.body.primaryKey;
    let valuelist = [];
    valuelist.push(false);
    valuelist.push(key);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesEdit = (model) => {
  try {
    var data = toEditModel(model);
    let valuelist = [];
    valuelist.push(data.contact_table_uuid);
    valuelist.push(data.address_table_uuid);
    valuelist.push(data.contact_telephone);
    valuelist.push(data.contact_email);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    valuelist.push(data.is_primary);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
  
    model.address_table_uuid = req.body["address_table_uuid"];
    model.contact_telephone = req.body["contact_telephone"];
    model.contact_email = req.body["contact_email"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.leave_table_uuid = req.body["leave_table_uuid"];
    model.description = req.body["description"];
    model.ref_uuid = req.body["ref_uuid"];
    model.ref_type = req.body["ref_type"];
    model.is_primary = req.body["is_primary"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["contact_table_uuid"];
      let label = getLabel(model);
      let rowData = model;
      let dropdownModel = {
        value: value,
        label: label,
        rowData: rowData,
      };
      optionList.push(dropdownModel);
    });
    return optionList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getLabel = (model) => {
  try {
    return model["contact_telephone"] + " " + model["contact_email"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    var model = {};
    model.contact_table_uuid = req.body["contact_table_uuid"];
    model.address_table_uuid = req.body["address_table_uuid"];
    model.contact_telephone = req.body["contact_telephone"];
    model.contact_email = req.body["contact_email"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.leave_table_uuid = req.body["leave_table_uuid"];
    model.description = req.body["description"];
    model.ref_uuid = req.body["ref_uuid"];
    model.ref_type = req.body["ref_type"];
    model.is_primary = req.body["is_primary"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toCreateModelByEmployee = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
  
    model.address_table_uuid = req["address_table_uuid"];
    model.contact_telephone = req["contact_telephone"];
    model.contact_email = req["contact_email"];
    model.employee_table_uuid = req["employee_table_uuid"];
    model.leave_table_uuid = req["leave_table_uuid"];
    model.description = req["description"];
    model.ref_uuid = req["ref_uuid"];
    model.ref_type = req["ref_type"];
    model.is_primary = req["is_primary"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlCreateByEmployee = (req) => {
  try {
    const keys = getKeysCreate(req);
    const index = getIndexCreateByEmployee(req);
    return (
      "INSERT INTO contact_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};

let getIndexCreateByEmployee = (req) => {
  try {
    var data = toCreateModelByEmployee(req);
    let indexList = [];
    Object.keys(data).forEach((key, index) => {
      indexList.push("$" + (index + 1));
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesCreateByEmployee = (model) => {
  try {
    var data = toCreateModelByEmployee(model);
   
    let valuelist = [];
    valuelist.push(data.address_table_uuid);
    valuelist.push(data.contact_telephone);
    valuelist.push(data.contact_email);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    valuelist.push(data.is_primary);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByEmployee = (model) => {
  try {
    return "SELECT * FROM vm_contact_table_item WHERE ref_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewContactWithUser = (model) => {
  try {
    return "SELECT * FROM vm_contact_table_list WHERE employee_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewContactfromCreateLeave = (model) => {
  try {
    return "SELECT * FROM vm_contact_table_list WHERE employee_table_uuid = $1 AND is_primary = 'true'";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getIndexCreateByLeave = (req) => {
  try {
    var data = toCreateModelByLeave(req);
    let indexList = [];
    Object.keys(data).forEach((key, index) => {
      indexList.push("$" + (index + 1));
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toCreateModelByLeave = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    model.address_table_uuid = req["address_table_uuid"];
    model.contact_telephone = req["contact_telephone"];
    model.contact_email = req["contact_email"];
    model.employee_table_uuid = req["employee_table_uuid"];
    model.leave_table_uuid = req["leave_table_uuid"];
    model.description = req["description"];
    model.ref_uuid = req["ref_uuid"];
    model.ref_type = req["ref_type"];
    model.is_primary = req["is_primary"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlCreateByLeave = (req) => {
  try {
    const keys = getKeysCreate(req);
    const index = getIndexCreateByLeave(req);
    return (
      "INSERT INTO contact_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreateByLeave = (model) => {
  try {
    var data = toCreateModelByLeave(model);
    let valuelist = [];
    valuelist.push(data.address_table_uuid);
    valuelist.push(data.contact_telephone);
    valuelist.push(data.contact_email);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    valuelist.push(data.is_primary);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByLeave = (model) => {
  try {
    return "SELECT * FROM vm_contact_table_item WHERE leave_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  toDropdown,
  getKeysEdit,
  getValuesEdit,
  getIndexEdit,
  getKeysCreate,
  getValuesCreate,
  getValuesDelete,
  getIndexCreate,
  getSqlCreate,
  getSqlEdit,
  getSqlList,
  getSqlDelete,
  getSqlView,
  getSqlDropdown,
  getIndexCreateByEmployee,
  getValuesCreateByEmployee,
  getSqlCreateByEmployee,
  getSqlViewByEmployee,
  getSqlViewContactWithUser,
  getSqlViewContactfromCreateLeave,
  getIndexCreateByLeave,
  getSqlCreateByLeave,
  getValuesCreateByLeave,
  getSqlViewByLeave
};
