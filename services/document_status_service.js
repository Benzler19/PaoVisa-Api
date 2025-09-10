const model = require("../model/document_status_model");
let createDocumentStatusTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getDocumentStatusTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let editDocumentStatusTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let deleteDocumentStatusTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getDocumentStatusTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getDocumentStatusDropDown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusDraft = async (req) => {
    try {
        return await model.statusdraftlist(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusWaitFromLead = async (req) => {
    try {
        return await model.statuswaitfromleadlist(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusLeadApprove = async (req) => {
    try {
        return await model.statusleadapprove(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusLeadDisapproval = async (req) => {
    try {
        return await model.statusleaddisapproval(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusWaitFromDirector = async (req) => {
    try {
        return await model.statuswaitfromdirectorlist(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusDirectorApprove = async (req) => {
    try {
        return await model.statusdirectorapprove(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusDirectorDisapproval = async (req) => {
    try {
        return await model.statusdirectordisapproval(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusPresidentApprove = async (req) => {
    try {
        return await model.statuspresidentapprove(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusPresidentDisapproval = async (req) => {
    try {
        return await model.statuspresidentdisapproval(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusComplete = async (req) => {
    try {
        return await model.statuscomplete(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let InitialDataStatusCancel = async (req) => {
    try {
        return await model.statuscancel(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
module.exports = {
    getDocumentStatusTableList,
    getDocumentStatusTableById,
    createDocumentStatusTable,
    editDocumentStatusTable,
    deleteDocumentStatusTable,
    getDocumentStatusDropDown,
    InitialDataStatusDraft,
    InitialDataStatusWaitFromLead,
    InitialDataStatusLeadApprove,
    InitialDataStatusLeadDisapproval,
    InitialDataStatusWaitFromDirector,
    InitialDataStatusDirectorApprove,
    InitialDataStatusDirectorDisapproval,
    InitialDataStatusPresidentApprove,
    InitialDataStatusPresidentDisapproval,
    InitialDataStatusComplete,
    InitialDataStatusCancel
};
