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
        keyList.push("status_name");
        keyList.push("status_desciption");
        keyList.push("status_code");
        keyList.push("is_active");
        keyList.push("ref_uuid");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("document_status_table_uuid");
        keyList.push("status_name");
        keyList.push("status_desciption");
        keyList.push("status_code");
        keyList.push("is_active");
        keyList.push("ref_uuid");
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
            "INSERT INTO document_status_table (" +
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
        return "UPDATE document_status_table SET is_active = $1  WHERE document_status_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDropdown = (req) => {
    try {
        return (
            "SELECT * FROM vw_document_status_table_dropdown " 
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
            "UPDATE document_status_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE document_status_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vw_document_status_table_list "
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlListStatusDraft = (req) => {
    try {
        return "SELECT * FROM vm_document_status_draft "
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vw_document_status_table_item WHERE document_status_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.status_name);
        valuelist.push(data.status_desciption);
        valuelist.push(data.status_code);
        valuelist.push(data.is_active);
        valuelist.push(data.ref_uuid);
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
        valuelist.push(data.document_status_table_uuid);
        valuelist.push(data.status_name);
        valuelist.push(data.status_desciption);
        valuelist.push(data.status_code);
        valuelist.push(data.is_active);
        valuelist.push(data.ref_uuid);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.status_name = req.body["status_name"];
        model.status_desciption = req.body["status_desciption"];
        model.status_code = req.body["status_code"];
        model.is_active = req.body["is_active"];
        model.ref_uuid = req.body["ref_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toDropdown = (modelList) => {
    try {
        let optionList = [];
        modelList.forEach((model) => {
            let value = model["document_status_table_uuid"];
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
        return model["status_name"] + " - " + model["status_code"];
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.document_status_table_uuid = req.body["document_status_table_uuid"];
        model.status_name = req.body["status_name"];
        model.status_desciption = req.body["status_desciption"];
        model.status_code = req.body["status_code"];
        model.is_active = req.body["is_active"];
        model.ref_uuid = req.body["ref_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlListStatusWaitFromLead = (req) => {
    try {
        return "SELECT * FROM vm_document_status_wait_from_lead"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusLeadApprove = (req) => {
    try {
        return "SELECT * FROM vm_document_status_lead_approve"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusLeadDisapproval = (req) => {
    try {
        return "SELECT * FROM vm_document_status_lead_disapproval"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusWaitFromDirector = (req) => {
    try {
        return "SELECT * FROM vm_document_status_wait_from_director"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusDirectorApprove = (req) => {
    try {
        return "SELECT * FROM vm_document_status_director_approve"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusDirectorDisapproval = (req) => {
    try {
        return "SELECT * FROM vm_document_status_director_disapproval"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusPresidentApprove = (req) => {
    try {
        return "SELECT * FROM vm_document_status_president_approve"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusPresidentDisapproval = (req) => {
    try {
        return "SELECT * FROM vm_document_status_president_disapproval"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusComplete = (req) => {
    try {
        return "SELECT * FROM vm_document_status_complete"
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlListStatusCancel = (req) => {
    try {
        return "SELECT * FROM vm_document_status_cancel"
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
    getSqlListStatusDraft,
    getSqlListStatusWaitFromLead,
    getSqlListStatusLeadApprove,
    getSqlListStatusLeadDisapproval,
    getSqlListStatusWaitFromDirector,
    getSqlListStatusDirectorApprove,
    getSqlListStatusDirectorDisapproval,
    getSqlListStatusPresidentApprove,
    getSqlListStatusPresidentDisapproval,
    getSqlListStatusComplete,
    getSqlListStatusCancel
};
