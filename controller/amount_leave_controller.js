const amountLeaveService = require("../services/amount_leave_service");
const respons = require("../shared/tools/respons_handler");

let createAmountLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await amountLeaveService.createAmountLeaveTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getAmountLeaveTableList = async (req, res) => {
    try {
        res
            .status(200)
            .json(await amountLeaveService.getAmountLeaveTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editAmountLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await amountLeaveService.editAmountLeaveTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteAmountLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await amountLeaveService.deleteAmountLeaveTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getAmountLeaveTableById = async (req, res) => {
    try {
        res.status(200).json(await amountLeaveService.getAmountLeaveTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    getAmountLeaveTableList,
    getAmountLeaveTableById,
    createAmountLeaveTable,
    editAmountLeaveTable,
    deleteAmountLeaveTable,
};
