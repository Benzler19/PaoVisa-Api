const model = require("../model/amount_leave_model");
let createAmountLeaveTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getAmountLeaveTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let editAmountLeaveTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let deleteAmountLeaveTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getAmountLeaveTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getAmountLeaveDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
module.exports = {
    getAmountLeaveTableList,
    getAmountLeaveTableById,
    createAmountLeaveTable,
    editAmountLeaveTable,
    deleteAmountLeaveTable,
    getAmountLeaveDropdown
};
