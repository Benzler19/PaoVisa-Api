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
        keyList.push("fiscal_year");
        keyList.push("start_date");
        keyList.push("end_date");
        keyList.push("description");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("fiscal_table_uuid");
        keyList.push("fiscal_year");
        keyList.push("start_date");
        keyList.push("end_date");
        keyList.push("description");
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
            "INSERT INTO fiscal_year_table (" +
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
        return "UPDATE fiscal_year_table SET is_active = $1  WHERE fiscal_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
        return (
            "SELECT * FROM vw_fiscal_year_table_dropdown " + mTools.getCondition(req)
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
            "UPDATE fiscal_year_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE fiscal_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlList = (req) => {
    try {
        return "SELECT * FROM vw_fiscal_year_table_list "
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlView = (model) => {
    try {
        return "SELECT * FROM vw_fiscal_year_table_item WHERE fiscal_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};
let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.fiscal_year);
        valuelist.push(data.start_date);
        valuelist.push(data.end_date);
        valuelist.push(data.description);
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
        valuelist.push(data.fiscal_table_uuid);
        valuelist.push(data.fiscal_year);
        valuelist.push(data.start_date);
        valuelist.push(data.end_date);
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
        model.fiscal_year = req.body["fiscal_year"];
        model.start_date = req.body["start_date"];
        model.end_date = req.body["end_date"];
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
            let value = model["fiscal_table_uuid"];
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
        return model["fiscal_year"] + " - " + model["start_date"];
    } catch (e) {
        throw new Error(e.message);
    }
};
let toEditModel = (req) => {
    try {
        const update_date = new Date().toISOString();
        var model = {};
        model.fiscal_table_uuid = req.body["fiscal_table_uuid"];
        model.fiscal_year = req.body["fiscal_year"];
        model.start_date = req.body["start_date"];
        model.end_date = req.body["end_date"];
        model.description = req.body["description"];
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
