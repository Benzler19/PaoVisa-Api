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
    keyList.push("leave_code");
    keyList.push("leave_type_table_uuid");
    keyList.push("startdate");
    keyList.push("enddate");
    keyList.push("starttime");
    keyList.push("endtime");
    keyList.push("employee_table_uuid");
    keyList.push("lead_reason");
    keyList.push("director_reason");
    keyList.push("president_reason");
    keyList.push("description");
    keyList.push("document_status_table_uuid");
    keyList.push("day_diff");
    keyList.push("lead_name");
    keyList.push("adminofficer_name");
    keyList.push("director_name");
    keyList.push("president_name");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
    let keyList = [];
    keyList.push("leave_table_uuid");
    keyList.push("leave_code");
    keyList.push("leave_type_table_uuid");
    keyList.push("startdate");
    keyList.push("enddate");
    keyList.push("starttime");
    keyList.push("endtime");
    keyList.push("employee_table_uuid");
    keyList.push("lead_reason");
    keyList.push("director_reason");
    keyList.push("president_reason");
    keyList.push("description");
    keyList.push("document_status_table_uuid");
    keyList.push("day_diff");
    keyList.push("lead_name");
    keyList.push("adminofficer_name");
    keyList.push("director_name");
    keyList.push("president_name");
    keyList.push("lead_approve");
    keyList.push("director_approve");
    keyList.push("president_approve");
    keyList.push("adminofficer_examine_date");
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
      "INSERT INTO leave_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "UPDATE leave_table SET  is_active  =  $1  WHERE leave_table_uuid = $2 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vw_leave_table_dropdown " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE leave_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE leave_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_list " 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlListWaitFromLead = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_list_from_lead WHERE department_table_uuid = $1" 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlListWaitFromDirector = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_list_from_director WHERE bureaus_table_uuid = $1" 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlListWaitFromPresident = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_list_from_president" 
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlListWaitFromAdminofficer = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_list_from_adminofficer WHERE department_table_uuid = $1"
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vm_leave_table_item WHERE leave_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};

let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.leave_code);
    valuelist.push(data.leave_type_table_uuid);
    valuelist.push(data.startdate);
    valuelist.push(data.enddate);
    valuelist.push(data.starttime);
    valuelist.push(data.endtime);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.lead_reason);
    valuelist.push(data.director_reason);
    valuelist.push(data.president_reason);
    valuelist.push(data.description);
    valuelist.push(data.document_status_table_uuid);
    valuelist.push(data.day_diff);
    valuelist.push(data.lead_name);
    valuelist.push(data.adminofficer_name);
    valuelist.push(data.director_name);
    valuelist.push(data.president_name);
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
    valuelist.push(data.leave_table_uuid);
    valuelist.push(data.leave_code);
    valuelist.push(data.leave_type_table_uuid);
    valuelist.push(data.startdate);
    valuelist.push(data.enddate);
    valuelist.push(data.starttime);
    valuelist.push(data.endtime);
    valuelist.push(data.employee_table_uuid);
    valuelist.push(data.lead_reason);
    valuelist.push(data.director_reason);
    valuelist.push(data.president_reason);
    valuelist.push(data.description);
    valuelist.push(data.document_status_table_uuid);
    valuelist.push(data.day_diff);
    valuelist.push(data.lead_name);
    valuelist.push(data.adminofficer_name);
    valuelist.push(data.director_name);
    valuelist.push(data.president_name);
    valuelist.push(data.lead_approve);
    valuelist.push(data.director_approve);
    valuelist.push(data.president_approve);
    valuelist.push(data.adminofficer_examine_date);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
  
    model.leave_code = req.body["leave_code"];
    model.leave_type_table_uuid = req.body["leave_type_table_uuid"];
    model.startdate = req.body["startdate"];
    model.enddate = req.body["enddate"];
    model.starttime = req.body["starttime"];
    model.endtime = req.body["endtime"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.lead_reason = req.body["lead_reason"];
    model.director_reason = req.body["director_reason"];
    model.president_reason = req.body["president_reason"];
    model.description = req.body["description"];
    model.document_status_table_uuid = req.body["document_status_table_uuid"];
    model.day_diff = req.body["day_diff"];
    model.lead_name = req.body["lead_name"];
    model.adminofficer_name = req.body["adminofficer_name"];
    model.director_name = req.body["director_name"];
    model.president_name = req.body["president_name"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["leave_table_uuid"];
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
    return model["leave_code"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    var model = {};
    model.leave_table_uuid = req.body["leave_table_uuid"];
    model.leave_code = req.body["leave_code"];
    model.leave_type_table_uuid = req.body["leave_type_table_uuid"];
    model.startdate = req.body["startdate"];
    model.enddate = req.body["enddate"];
    model.starttime = req.body["starttime"];
    model.endtime = req.body["endtime"];
    model.employee_table_uuid = req.body["employee_table_uuid"];
    model.lead_reason = req.body["lead_reason"];
    model.director_reason = req.body["director_reason"];
    model.president_reason = req.body["president_reason"];
    model.description = req.body["description"];
    model.document_status_table_uuid = req.body["document_status_table_uuid"];
    model.day_diff = req.body["day_diff"];
    model.lead_name = req.body["lead_name"];
    model.adminofficer_name = req.body["adminofficer_name"];
    model.director_name = req.body["director_name"];
    model.president_name = req.body["president_name"];
    model.lead_approve = req.body["lead_approve"];
    model.director_approve = req.body["director_approve"];
    model.president_approve = req.body["president_approve"];
    model.adminofficer_examine_date = req.body["adminofficer_examine_date"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDayOfLeave = (req) => {
  try {
    return "SELECT * FROM vm_select_day_diff_item WHERE employee_table_uuid = '"+req.primaryKey+"' AND startdate LIKE '"+req.year+"%'";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlListById = (model) => {
  try {
    return "SELECT * FROM vm_leave_table_list WHERE employee_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlViewLatestLeave = (req) => {
  try {
    return "SELECT * FROM vm_leave_table_item WHERE employee_table_uuid = $1 AND status_name = 'เสร็จสิ้น' AND startdate < '"+req.startdate+"' ORDER BY startdate DESC LIMIT 1";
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
  getSqlListWaitFromLead,
  getSqlListWaitFromDirector,
  getSqlListWaitFromPresident,
  getSqlListWaitFromAdminofficer,
  getSqlDayOfLeave,
  getSqlListById,
  getSqlViewLatestLeave,
};
