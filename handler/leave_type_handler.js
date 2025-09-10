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
        keyList.push("leave_type");
        keyList.push("details");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("leave_type_table_uuid");
        keyList.push("leave_type");
        keyList.push("details");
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
            "INSERT INTO leave_type_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDelete = (model) => {
    try {
        return "UPDATE leave_type_table SET  deleted_at  =  now()  WHERE leave_type_table_uuid = $1 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
        return "SELECT * FROM vm_leave_type_table_dropdown "
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE leave_type_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE leave_type_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_leave_type_table_list "
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_leave_type_table_item WHERE leave_type_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};
let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.leave_type);
        valuelist.push(data.details);
        return valuelist;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getValuesDelete = (req) => {
    try {
        const key = req.body.primaryKey;
        let valuelist = [];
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
        valuelist.push(data.leave_type_table_uuid);
        valuelist.push(data.leave_type);
        valuelist.push(data.details);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};
let toCreateModel = (req) => {
    try {
        var model = {};
        model.leave_type = req.body["leave_type"];
        model.details = req.body["details"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let toDropdown = (modelList) => {
    try {
        let optionList = [];
        modelList.forEach((model) => {
            let value = model["leave_type_table_uuid"];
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
        return model["leave_type"]
    } catch (e) {
        throw new Error(e.message);
    }
};
let toEditModel = (req) => {
    try {
        var model = {};
        model.leave_type_table_uuid = req.body["leave_type_table_uuid"];
        model.leave_type = req.body["leave_type"];
        model.details = req.body["details"];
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
    getSqlDropdown
};
