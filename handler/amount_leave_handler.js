const mTools = require("../shared/tools/tools");
const mAuth = require("../services/authen_services");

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
        keyList.push("employee_table_uuid");
        keyList.push("leave_type_table_uuid");
        keyList.push("total_leave_days");
        keyList.push("remaining_leave_days");
        keyList.push("used_leave_days");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("amount_leave_table_uuid");
        keyList.push("employee_table_uuid");
        keyList.push("leave_type_table_uuid");
        keyList.push("total_leave_days");
        keyList.push("remaining_leave_days");
        keyList.push("used_leave_days");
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
        const keys = getKeysCreate(req);
        const index = getIndexCreate(req);
        return (
            "INSERT INTO amount_leave_table (" +
            keys +
            ") values (" +
            index +
            ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE amount_leave_table SET is_active = $1  WHERE amount_leave_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDropdown = (req) => {
    try {
        return (
            "SELECT * FROM vw_amount_leave_table_dropdown " + mTools.getCondition(req)
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE amount_leave_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE amount_leave_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vw_amount_leave_table_list "
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vw_amount_leave_table_item WHERE amount_leave_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.employee_table_uuid);
        valuelist.push(data.leave_type_table_uuid);
        valuelist.push(data.total_leave_days);
        valuelist.push(data.remaining_leave_days);
        valuelist.push(data.used_leave_days);
        return valuelist;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesDelete = (req) => {
    try {
        const update_date = new Date().toISOString();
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
        valuelist.push(data.amount_leave_table_uuid);
        valuelist.push(data.employee_table_uuid);
        valuelist.push(data.leave_type_table_uuid);
        valuelist.push(data.total_leave_days);
        valuelist.push(data.remaining_leave_days);
        valuelist.push(data.used_leave_days);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        const create_date = new Date().toISOString();
        var model = {};
        model.employee_table_uuid = req.body["employee_table_uuid"];
        model.leave_type_table_uuid = req.body["leave_type_table_uuid"];
        model.total_leave_days = req.body["total_leave_days"];
        model.remaining_leave_days = req.body["remaining_leave_days"];
        model.used_leave_days = req.body["used_leave_days"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toDropdown = (modelList) => {
    try {
        let optionList = [];
        modelList.forEach((model) => {
            let value = model["amount_leave_table_uuid"];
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
        return model["employee_table_uuid"] + " - " + model["leave_type_table_uuid"];
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        const update_date = new Date().toISOString();
        var model = {};
        model.amount_leave_table_uuid = req.body["amount_leave_table_uuid"];
        model.employee_table_uuid = req.body["employee_table_uuid"];
        model.leave_type_table_uuid = req.body["leave_type_table_uuid"];
        model.total_leave_days = req.body["total_leave_days"];
        model.remaining_leave_days = req.body["remaining_leave_days"];
        model.used_leave_days = req.body["used_leave_days"];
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
};
