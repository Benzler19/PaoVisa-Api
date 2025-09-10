const fiscal_yearService = require("../services/fiscal_year_service");
const respons = require("../shared/tools/respons_handler");
let createFiscalYearTable = async (req, res) => {
    try {
        res.status(200).json(await fiscal_yearService.createFiscalYearTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};
let getFiscalYearTableList = async (req, res) => {
    try {
        res
            .status(200)
            .json(await fiscal_yearService.getFiscalYearTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};
let editFiscalYearTable = async (req, res) => {
    try {
        res.status(200).json(await fiscal_yearService.editFiscalYearTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};
let deleteFiscalYearTable = async (req, res) => {
    try {
        res.status(200).json(await fiscal_yearService.deleteFiscalYearTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};
let getFiscalYearTableById = async (req, res) => {
    try {
        res.status(200).json(await fiscal_yearService.getFiscalYearTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
module.exports = {
    getFiscalYearTableList,
    getFiscalYearTableById,
    createFiscalYearTable,
    editFiscalYearTable,
    deleteFiscalYearTable,
};
