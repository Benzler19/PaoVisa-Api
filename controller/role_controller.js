const RoleService = require("../services/role_service");
const respons = require("../shared/tools/respons_handler");

let createRoleTable = async (req, res) => {
    try {
        res.status(200).json(await RoleService.createRoleTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getRoleTableList = async (req, res) => {
    try {
        res.status(200).json(await RoleService.getRoleTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editRoleTable = async (req, res) => {
    try {
        res.status(200).json(await RoleService.editRoleTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteRoleTable = async (req, res) => {
    try {
        res.status(200).json(await RoleService.deleteRoleTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getRoleTableById = async (req, res) => {
    try {
        res.status(200).json(await RoleService.getRoleTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getRoleDropdown = async (req, res) => {
    try {
        res.status(200).json(await RoleService.getRoleDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createRoleTable,
    getRoleTableList,
    editRoleTable,
    deleteRoleTable,
    getRoleTableById,
    getRoleDropdown
};
