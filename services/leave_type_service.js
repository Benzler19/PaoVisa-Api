const model = require("../model/leave_type_model");

let createLeaveTypeTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getLeaveTypeTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editLeaveTypeTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteLeaveTypeTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getLeaveTypeTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getLeaveTypeDropDown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    createLeaveTypeTable,
    getLeaveTypeTableList,
    editLeaveTypeTable,
    deleteLeaveTypeTable,
    getLeaveTypeTableById,
    getLeaveTypeDropDown
};
