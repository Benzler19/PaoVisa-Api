const PrefixService = require("../services/prefix_service");
const respons = require("../shared/tools/respons_handler");

let createPrefixTable = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.createPrefixTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getPrefixTableList = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.getPrefixTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editPrefixTable = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.editPrefixTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deletePrefixTable = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.deletePrefixTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getPrefixTableById = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.getPrefixTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getPrefixDropdown = async (req, res) => {
    try {
        res.status(200).json(await PrefixService.getPrefixDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createPrefixTable,
    getPrefixTableList,
    editPrefixTable,
    deletePrefixTable,
    getPrefixTableById,
    getPrefixDropdown
};
