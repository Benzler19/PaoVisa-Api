const model = require("../model/fiscal_year_model");
let createFiscalYearTable = async (req) => {
    try {
        console.log("555555555")
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getFiscalYearTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let editFiscalYearTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let deleteFiscalYearTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getFiscalYearTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
let getFiscalYearDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};
module.exports = {
    getFiscalYearTableList,
    getFiscalYearTableById,
    createFiscalYearTable,
    editFiscalYearTable,
    deleteFiscalYearTable,
    getFiscalYearDropdown
};
