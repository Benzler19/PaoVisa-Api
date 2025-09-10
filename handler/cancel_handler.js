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
        keyList.push("startdate");
        keyList.push("enddate");
        keyList.push("starttime");
        keyList.push("endtime");
        keyList.push("description");
        keyList.push("document_status_table");
        keyList.push("leave_table_uuid");
        keyList.push("create_date");
        keyList.push("day_diff");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("cancel_table_uuid");
        keyList.push("startdate");
        keyList.push("enddate");
        keyList.push("starttime");
        keyList.push("endtime");
        keyList.push("description");
        keyList.push("document_status_table");
        keyList.push("leave_table_uuid");
        keyList.push("create_date");
        keyList.push("day_diff");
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
            "INSERT INTO cancel_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE cancel_table SET is_active = $1 WHERE cancel_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE cancel_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE cancel_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM cancel_table WHERE is_active = true"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM cancel_table WHERE cancel_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.startdate);
        valuelist.push(data.enddate);
        valuelist.push(data.starttime);
        valuelist.push(data.endtime);
        valuelist.push(data.description);
        valuelist.push(data.document_status_table_uuid);
        valuelist.push(data.leave_table_uuid);
        valuelist.push(data.create_date);
        valuelist.push(data.day_diff);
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
        valuelist.push(data.cancel_table_uuid);
        valuelist.push(data.enddate);
        valuelist.push(data.starttime);
        valuelist.push(data.endtime);
        valuelist.push(data.description);
        valuelist.push(data.document_status_table_uuid);
        valuelist.push(data.leave_table_uuid);
        valuelist.push(data.create_date);
        valuelist.push(data.day_diff);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.startdate = req.body["startdate"];
        model.enddate = req.body["enddate"];
        model.starttime = req.body["starttime"];
        model.endtime = req.body["endtime"];
        model.description = req.body["description"];
        model.document_status_table_uuid = req.body["document_status_table_uuid"];
        model.leave_table_uuid = req.body["leave_table_uuid"];
        model.create_date = req.body["create_date"];
        model.day_diff = req.body["day_diff"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.cancel_table_uuid = req.body["cancel_table_uuid"];
        model.startdate = req.body["startdate"];
        model.enddate = req.body["enddate"];
        model.starttime = req.body["starttime"];
        model.endtime = req.body["endtime"];
        model.description = req.body["description"];
        model.document_status_table_uuid = req.body["document_status_table_uuid"];
        model.leave_table_uuid = req.body["leave_table_uuid"];
        model.create_date = req.body["create_date"];
        model.day_diff = req.body["day_diff"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlViewByLeave = (model) => {
    try {
      return "SELECT * FROM vm_cancel_table_item WHERE leave_table_uuid = $1";
    } catch (e) {
      throw new Error(e.message);
    }
  };

module.exports = {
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
    getSqlViewByLeave
};
