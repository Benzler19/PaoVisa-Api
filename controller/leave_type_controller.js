const leaveTypeService = require("../services/leave_type_service");
const respons = require("../shared/tools/respons_handler");

let createLeaveTypeTable = async (req, res) => {
    try {
        res.status(200).json(await leaveTypeService.createLeaveTypeTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getLeaveTypeTableList = async (req, res) => {
    try {
        res.status(200).json(await leaveTypeService.getLeaveTypeTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editLeaveTypeTable = async (req, res) => {
    try {
        res.status(200).json(await leaveTypeService.editLeaveTypeTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteLeaveTableType = async (req, res) => {
    try {
        res.status(200).json(await leaveTypeService.deleteLeaveTypeTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getLeaveTypeTableById = async (req, res) => {
    try {
        res.status(200).json(await leaveTypeService.getLeaveTypeTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createLeaveTypeTable,
    getLeaveTypeTableList,
    editLeaveTypeTable,
    deleteLeaveTableType,
    getLeaveTypeTableById
}
