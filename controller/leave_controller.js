const LeaveService = require("../services/leave_service");
const LeaveTypeService = require("../services/leave_type_service");
const respons = require("../shared/tools/respons_handler");

let createLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.createLeaveTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getLeaveTableList = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.editLeaveTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteLeaveTable = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.deleteLeaveTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getLeaveTableById = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getLeaveTableListWaitFromLead = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableListWaitFromLead(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let getLeaveTableListWaitFromDirector = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableListWaitFromDirector(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let getLeaveTableListWaitFromPresident = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableListWaitFromPresident(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let getLeaveTableListWaitFromAdminofficer = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableListWaitFromAdminofficer(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let getLeaveTypeDropDown = async (req, res) => {
    try {
      res.status(200).json(await LeaveTypeService.getLeaveTypeDropDown(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
};

let createLeaveWithAssignmentAndContact = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.createLeaveWithAssignmentAndContact(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let initialDataDayOfLeave = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.initialDataDayOfLeave(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getLeaveTableListById = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLeaveTableListById(req));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let getLatestLeave = async (req, res) => {
    try {
        res.status(200).json(await LeaveService.getLatestLeave(req));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

module.exports = {
    createLeaveTable,
    getLeaveTableList,
    editLeaveTable,
    deleteLeaveTable,
    getLeaveTableById,
    getLeaveTableListWaitFromLead,
    getLeaveTableListWaitFromDirector,
    getLeaveTableListWaitFromPresident,
    getLeaveTableListWaitFromAdminofficer,
    getLeaveTypeDropDown,
    createLeaveWithAssignmentAndContact,
    initialDataDayOfLeave,
    getLeaveTableListById,
    getLatestLeave,
}