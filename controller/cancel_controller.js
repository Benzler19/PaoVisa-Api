const cancelService = require("../services/cancel_service");
const respons = require("../shared/tools/respons_handler");

let createCancelTable = async (req, res) => {
    try {
        res.status(200).json(await cancelService.createCancelTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getCancelTableList = async (req, res) => {
    try {
        res.status(200).json(await cancelService.getCancelTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editCancelTable = async (req, res) => {
    try {
        res.status(200).json(await cancelService.editCancelTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteCancelTable = async (req, res) => {
    try {
        res.status(200).json(await cancelService.deleteCancelTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getCancelTableById = async (req, res) => {
    try {
        res.status(200).json(await cancelService.getCancelTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getCancelTableByLeave = async (req, res) => {
    try {
        res.status(200).json(await cancelService.getCancelTableByLeave(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createCancelTable,
    getCancelTableList,
    editCancelTable,
    deleteCancelTable,
    getCancelTableById,
    getCancelTableByLeave
};
