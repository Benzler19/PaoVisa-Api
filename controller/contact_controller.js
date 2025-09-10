const ContactService = require("../services/contact_service");
const respons = require("../shared/tools/respons_handler");

let createContactTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.createContactTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getContactTableList = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editContactTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.editContactTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteContactTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.deleteContactTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getContactTableById = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getContactTableByEmployee = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactTableByEmployee(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getContactWithUser = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactWithUser(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let createContactWithEmployeeTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.createContactWithEmployeeTable(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let deleteContactWithAddressTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.deleteContactWithAddressTable(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getContactfromCreateLeave = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactfromCreateLeave(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getContactTableByLeave = async (req, res) => {
    try {
        res.status(200).json(await ContactService.getContactTableByLeave(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let editContactWithEmployeeTable = async (req, res) => {
    try {
        res.status(200).json(await ContactService.editContactWithEmployeeTable(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createContactTable,
    getContactTableList,
    editContactTable,
    deleteContactTable,
    getContactTableById,
    getContactTableByEmployee,
    getContactWithUser,
    createContactWithEmployeeTable,
    deleteContactWithAddressTable,
    getContactfromCreateLeave,
    getContactTableByLeave,
    editContactWithEmployeeTable
};
