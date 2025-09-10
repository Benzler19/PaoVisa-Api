const AddressService = require("../services/address_service");
const respons = require("../shared/tools/respons_handler");

let createAddressTable = async (req, res) => {
    try {
        res.status(200).json(await AddressService.createAddressTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getAddressTableList = async (req, res) => {
    try {
        res.status(200).json(await AddressService.getAddressTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editAddressTable = async (req, res) => {
    try {
        res.status(200).json(await AddressService.editAddressTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteAddressTable = async (req, res) => {
    try {
        res.status(200).json(await AddressService.deleteAddressTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getAddressTableById = async (req, res) => {
    try {
        res.status(200).json(await AddressService.getAddressTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createAddressTable,
    getAddressTableList,
    editAddressTable,
    deleteAddressTable,
    getAddressTableById
};
