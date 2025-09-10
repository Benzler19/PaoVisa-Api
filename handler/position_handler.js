const mTools = require("../shared/tools/tools");
const mAuth = require("../services/authen_services");

let getIndexCreate = (req) => {
  try {
    var data = toCreateModel(req);
    let indexList = Object.keys(data).map((key, index) => {
      return "$" + (index + 1);
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getIndexEdit = (req) => {
  try {
    var data = toEditModel(req);
    let indexList = Object.keys(data).map((key, index) => {
      return "$" + (index + 1);
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getKeysCreate = () => {
  try {
    let keyList = [
      "position_code",
      "department_table_uuid",
      "description",
      "is_active",
    ];
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getKeysEdit = () => {
  try {
    let keyList = [
      "position_table_uuid",
      "position_code",
      "department_table_uuid",
      "description",
    ];
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getRoWAuth = (list) => {
  list.forEach((element) => {
    element["rowAuthorize"] = 4;
  });
};

let getSqlCreate = (req) => {
  try {
    const keys = getKeysCreate();
    const index = getIndexCreate(req);
    return (
      "INSERT INTO position_table (" +
      keys.join(", ") +
      ") VALUES (" +
      index.join(", ") +
      ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlDelete = () => {
  try {
    return "UPDATE position_table SET is_active = $1 WHERE position_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vm_position_table_dropdown ";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdownByDepartment = (req) => {
  try {
    return "SELECT * FROM vm_position_table_dropdown WHERE department_table_uuid = $1 ";
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit();
    const index = getIndexEdit(req);
    return (
      "UPDATE position_table SET " +
      keys.map((key) => key + " = ?").join(", ") +
      " WHERE position_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlList = () => {
  try {
    return "SELECT * FROM vw_position_table_list";
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlView = () => {
  try {
    return "SELECT * FROM vw_position_table_item WHERE position_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesCreate = (req) => {
  try {
    var data = toCreateModel(req);
    let valuelist = [
      data.position_code,
      data.department_table_uuid,
      data.description,
      data.is_active,
    ];
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesDelete = (req) => {
  try {
    const key = req.body.primaryKey;
    let valuelist = [false, key];
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesEdit = (req) => {
  try {
    var data = toEditModel(req);
    let valuelist = [
      data.position_table_uuid,
      data.position_code,
      data.department_table_uuid,
      data.description,
    ];
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};

let toCreateModel = (req) => {
  try {
    var model = {};
    model.position_code = req.body.position_code;
    model.department_table_uuid = req.body.department_table_uuid;
    model.description = req.body.description;
    model.is_active = true;
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};

let toDropdown = (modelList) => {
  try {
    let optionList = modelList.map((model) => {
      let value = model.position_table_uuid;
      let label = getLabel(model);
      let rowData = model;
      let dropdownModel = {
        value: value,
        label: label,
        rowData: rowData,
      };
      return dropdownModel;
    });
    return optionList;
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLabel = (model) => {
  try {
    return model["description"];
  } catch (e) {
    throw new Error(e.message);
  }
};

let toEditModel = (req) => {
  try {
    var model = {};
    model.position_table_uuid = req.body.position_table_uuid;
    model.position_code = req.body.position_code;
    model.department_table_uuid = req.body.department_table_uuid;
    model.description = req.body.description;
    return model;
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
  getRoWAuth,
  getSqlDropdownByDepartment,
};
