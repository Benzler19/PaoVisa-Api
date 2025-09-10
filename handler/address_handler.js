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
    keyList.push("address_detail");
    keyList.push("sub_district_table_id");
    keyList.push("district_table_id");
    keyList.push("province_table_id");
    keyList.push("description");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
    let keyList = [];
    keyList.push("address_table_uuid");
    keyList.push("address_detail");
    keyList.push("sub_district_table_id");
    keyList.push("district_table_id");
    keyList.push("province_table_id");
    keyList.push("description");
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
      "INSERT INTO address_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "UPDATE address_table SET  is_active  =  $1  WHERE address_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vw_address_table_dropdown " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE address_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE address_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    return "SELECT * FROM vm_address_table_list " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vm_address_table_item WHERE address_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.address_detail);
    valuelist.push(data.sub_district_table_id);
    valuelist.push(data.district_table_id);
    valuelist.push(data.province_table_id);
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
    valuelist.push(data.address_table_uuid);
    valuelist.push(data.address_detail);
    valuelist.push(data.sub_district_table_id);
    valuelist.push(data.district_table_id);
    valuelist.push(data.province_table_id);
    valuelist.push(data.description);

    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    model.address_detail = req.body["address_detail"];
    model.sub_district_table_id = req.body["sub_district_table_id"];
    model.district_table_id = req.body["district_table_id"];
    model.province_table_id = req.body["province_table_id"];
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
      let value = model["address_table_uuid"];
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
    return model["address_detail"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    var model = {};
    model.address_table_uuid = req.body["address_table_uuid"];
    model.address_detail = req.body["address_detail"];
    model.sub_district_table_id = req.body["sub_district_table_id"];
    model.district_table_id = req.body["district_table_id"];
    model.province_table_id = req.body["province_table_id"];
    model.description = req.body["description"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toCreateModelNoBody = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    model.address_detail = req["address_detail"];
    model.sub_district_table_id = req["sub_district_table_id"];
    model.district_table_id = req["district_table_id"];
    model.province_table_id = req["province_table_id"];
    model.description = req["description"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlCreateNoBody = (req) => {
  try {
    const keys = getKeysCreate(req);
    const index = getIndexCreateNoBody(req);
    return (
      "INSERT INTO address_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getIndexCreateNoBody = (req) => {
  try {
    var data = toCreateModelNoBody(req);
    let indexList = [];
    Object.keys(data).forEach((key, index) => {
      indexList.push("$" + (index + 1));
    });
    return indexList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreateNoBody = (model) => {
  try {
    var data = toCreateModelNoBody(model);
    let valuelist = [];
    valuelist.push(data.address_detail);
    valuelist.push(data.sub_district_table_id);
    valuelist.push(data.district_table_id);
    valuelist.push(data.province_table_id);
    valuelist.push(data.description);
    return valuelist;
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
    model.address_detail = req["address_detail"];
    model.sub_district_table_id = req["sub_district_table_id"];
    model.district_table_id = req["district_table_id"];
    model.province_table_id = req["province_table_id"];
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
      "INSERT INTO address_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesCreateByLeave = (model) => {
  try {
    var data = toCreateModelByLeave(model);
    let valuelist = [];
    valuelist.push(data.address_detail);
    valuelist.push(data.sub_district_table_id);
    valuelist.push(data.district_table_id);
    valuelist.push(data.province_table_id);
    valuelist.push(data.description);
    return valuelist;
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
  getValuesCreateNoBody,
  getIndexCreateNoBody,
  getSqlCreateNoBody,
  getIndexCreateByLeave,
  getValuesCreateByLeave,
  getSqlCreateByLeave
};
