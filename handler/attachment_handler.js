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
    keyList.push("file_content");
    keyList.push("file_type");
    keyList.push("file_name");
    keyList.push("uploaded_by");
    keyList.push("ref_uuid");
    keyList.push("ref_type");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
    let keyList = [];
    keyList.push("attachment_table_uuid");
    keyList.push("file_content");
    keyList.push("file_type");
    keyList.push("file_name");
    keyList.push("ref_uuid");
    keyList.push("ref_type");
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
      "INSERT INTO attachment_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "UPDATE attachment_table SET is_active = $1 WHERE attachment_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vw_attachment_table_dropdown " 
    } catch (e) {
      throw new Error(e.message);
    }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE attachment_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE attachment_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    return "SELECT * FROM vm_attachment_table_list " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vm_attachment_table_item WHERE attachment_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.file_content);
    valuelist.push(data.file_type);
    valuelist.push(data.file_name);
    valuelist.push(data.uploaded_by);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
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
    valuelist.push(data.attachment_table_uuid);
    valuelist.push(data.file_content);
    valuelist.push(data.file_type);
    valuelist.push(data.file_name);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    model.file_content = req.body["file_content"];
    model.file_type = req.body["file_type"];
    model.file_name = req.body["file_name"];
    model.uploaded_by = req.body["uploaded_by"];
    model.ref_uuid = req.body["ref_uuid"];
    model.ref_type = req.body["ref_type"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["attachment_table_uuid"];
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
    return model["file_name"]+ " " + model["file_type"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    var model = {};
    model.attachment_table_uuid = req.body["attachment_table_uuid"];
    model.file_content = req.body["file_content"];
    model.file_type = req.body["file_type"];
    model.file_name = req.body["file_name"];
    model.ref_uuid = req.body["ref_uuid"];
    model.ref_type = req.body["ref_type"];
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
    model.file_content = req["file_content"];
    model.file_type = req["file_type"];
    model.file_name = req["file_name"];
    model.uploaded_by = req["uploaded_by"];
    model.ref_uuid = req["ref_uuid"];
    model.ref_type = req["ref_type"];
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
      "INSERT INTO attachment_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreateByLeave = (model) => {
  try {
    var data = toCreateModelByLeave(model);
    let valuelist = [];
    valuelist.push(data.file_content);
    valuelist.push(data.file_type);
    valuelist.push(data.file_name);
    valuelist.push(data.uploaded_by);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByLeave = (model) => {
  try {
    return "SELECT * FROM vm_attachment_table_item WHERE ref_uuid = $1 AND ref_type = '3'";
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
let toCreateModelByEmployee = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    model.file_content = req["file_content"];
    model.file_type = req["file_type"];
    model.file_name = req["file_name"];
    model.uploaded_by = req["uploaded_by"];
    model.ref_uuid = req["ref_uuid"];
    model.ref_type = req["ref_type"];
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
      "INSERT INTO attachment_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreateByEmployee = (model) => {
  try {
    var data = toCreateModelByEmployee(model);
    let valuelist = [];
    valuelist.push(data.file_content);
    valuelist.push(data.file_type);
    valuelist.push(data.file_name);
    valuelist.push(data.uploaded_by);
    valuelist.push(data.ref_uuid);
    valuelist.push(data.ref_type);
    return valuelist;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewBySignature = (model) => {
  try {
    return "SELECT * FROM vm_attachment_table_item WHERE ref_uuid = $1 AND ref_type = '2'";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewByProfile = (model) => {
  try {
    return "SELECT * FROM vm_attachment_table_item WHERE ref_uuid = $1 AND ref_type = '1'";
  } catch (e) {
    throw new Error(e.message);
  }
}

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
  getIndexCreateByLeave,
  getSqlCreateByLeave,
  getValuesCreateByLeave,
  getSqlViewByLeave,
  getIndexCreateByEmployee,
  getSqlCreateByEmployee,
  getValuesCreateByEmployee,
  getSqlViewBySignature,
  getSqlViewByProfile,
};
