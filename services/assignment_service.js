const model = require("../model/assignment_model");

let createAssignmentTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getAssignmentTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editAssignmentTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteAssignmentTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getAssignmentTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getAssignmentDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getAssignmentTableByLeave = async (req) => {
    try {
        return await model.viewByLeave(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getAssignmentTableByEmployee = async (req) => {
    try {
        return await model.viewByEmployee(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    getAssignmentTableList,
    getAssignmentTableById,
    createAssignmentTable,
    editAssignmentTable,
    deleteAssignmentTable,
    getAssignmentDropdown,
    getAssignmentTableByLeave,
    getAssignmentTableByEmployee
};
