const documentStatusService = require("../services/document_status_service");
const respons = require("../shared/tools/respons_handler");

let createDocumentStatusTable = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.createDocumentStatusTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getDocumentStatusTableList = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.getDocumentStatusTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editDocumentStatusTable = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.editDocumentStatusTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteDocumentStatusTable = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.deleteDocumentStatusTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getDocumentStatusTableById = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.getDocumentStatusTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let InitialDataStatusDraft = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusDraft(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let InitialDataStatusWaitFromLead = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusWaitFromLead(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusLeadApprove = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusLeadApprove(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusLeadDisapproval = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusLeadDisapproval(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusWaitFromDirector = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusWaitFromDirector(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusDirectorApprove = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusDirectorApprove(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusDirectorDisapproval = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusDirectorDisapproval(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusPresidentApprove = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusPresidentApprove(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusPresidentDisapproval = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusPresidentDisapproval(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusComplete = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusComplete(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let InitialDataStatusCancel = async (req, res) => {
    try {
        res.status(200).json(await documentStatusService.InitialDataStatusCancel(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
module.exports = {
    getDocumentStatusTableList,
    getDocumentStatusTableById,
    createDocumentStatusTable,
    editDocumentStatusTable,
    deleteDocumentStatusTable,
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
