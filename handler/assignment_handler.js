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
    keyList.push("assignment_code");
    keyList.push("assignment_name");
    keyList.push("assignment_date");
    keyList.push("employee_table_uuid");
    keyList.push("leave_table_uuid");
    keyList.push("description");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
    let keyList = [];
    keyList.push("assignment_table_uuid");
    keyList.push("assignment_code");
    keyList.push("assignment_name");
    keyList.push("assignment_date");
    keyList.push("employee_table_uuid");
    keyList.push("leave_table_uuid");
    keyList.push("description");
    keyList.push("accept");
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
      "INSERT INTO assignment_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "UPDATE assignment_table SET  is_active  =  $1  WHERE assignment_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vm_assignment_table_dropdown " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE assignment_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE assignment_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    return "SELECT * FROM vm_assignment_table_list " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vm_assignment_table_item WHERE assignment_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.assignment_code);
    valuelist.push(data.assignment_name);
    valuelist.push(data.assignment_date);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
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
    valuelist.push(data.assignment_table_uuid);
    valuelist.push(data.assignment_code);
    valuelist.push(data.assignment_name);
    valuelist.push(data.assignment_date);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    valuelist.push(data.accept);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
  
    model.assignment_code = req.body["assignment_code"];
    model.assignment_name = req.body["assignment_name"];
    model.assignment_date = req.body["assignment_date"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.leave_table_uuid = req.body["leave_table_uuid"];
    model.description = req.body["description"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["assignment_table_uuid"];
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
    return model["assignment_code"] + " - " + model["assignment_name"]+" "+ model["assignment_date"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    var model = {};
    model.assignment_table_uuid = req.body["assignment_table_uuid"];
    model.assignment_code = req.body["assignment_code"];
    model.assignment_name = req.body["assignment_name"];
    model.assignment_date = req.body["assignment_date"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.leave_table_uuid = req.body["leave_table_uuid"];
    model.description = req.body["description"];
    model.accept = req.body["accept"];
    return model;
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
    model.assignment_code = req["assignment_code"];
    model.assignment_name = req["assignment_name"];
    model.assignment_date = req["assignment_date"];
    model.employee_table_uuid = req["employee_table_uuid"];
    model.leave_table_uuid = req["leave_table_uuid"];
    model.description = req["description"];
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
      "INSERT INTO assignment_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreateByLeave = (model) => {
  try {
    var data = toCreateModelByLeave(model);
    let valuelist = [];
    valuelist.push(data.assignment_code);
    valuelist.push(data.assignment_name);
    valuelist.push(data.assignment_date);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.description);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByLeave = (model) => {
  try {
    return "SELECT * FROM vm_assignment_table_item WHERE leave_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByEmployee = (model) => {
  try {
    return "SELECT * FROM vm_assignment_table_list WHERE employee_table_uuid = $1";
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
  getValuesCreateByLeave,
  getSqlViewByLeave,
  getSqlCreateByLeave,
  getSqlViewByEmployee
};
