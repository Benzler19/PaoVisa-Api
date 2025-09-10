const AssignmentService = require("../services/assignment_service");
const respons = require("../shared/tools/respons_handler");

let createAssignmentTable = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.createAssignmentTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getAssignmentTableList = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.getAssignmentTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editAssignmentTable = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.editAssignmentTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteAssignmentTable = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.deleteAssignmentTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getAssignmentTableById = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.getAssignmentTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getAssignmentTableByLeave = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.getAssignmentTableByLeave(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let getAssignmentTableByEmployee = async (req, res) => {
    try {
        res.status(200).json(await AssignmentService.getAssignmentTableByEmployee(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createAssignmentTable,
    getAssignmentTableList,
    editAssignmentTable,
    deleteAssignmentTable,
    getAssignmentTableById,
    getAssignmentTableByLeave,
    getAssignmentTableByEmployee
};
