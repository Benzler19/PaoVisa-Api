const model = require("../model/cancel_model");

let createCancelTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getCancelTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editCancelTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteCancelTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getCancelTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getCancelTableByLeave = async (req) => {
    try {
        return await model.viewByLeave(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    getCancelTableList,
    getCancelTableById,
    createCancelTable,
    editCancelTable,
    deleteCancelTable,
    getCancelTableByLeave
};
