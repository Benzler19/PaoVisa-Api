const AttachmentService = require("../services/attachment_service");
const respons = require("../shared/tools/respons_handler");

let createAttachmentTable = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.createAttachmentTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getAttachmentTableList = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.getAttachmentTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editAttachmentTable = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.editAttachmentTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteAttachmentTable = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.deleteAttachmentTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getAttachmentTableById = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.getAttachmentTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let getAttachmentTableByLeave = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.getAttachmentTableByLeave(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let getAttachmentTableBySignature = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.getAttachmentTableBySignature(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
let getAttachmentTableByProfile = async (req, res) => {
    try {
        res.status(200).json(await AttachmentService.getAttachmentTableByProfile(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};
module.exports = {
    createAttachmentTable,
    getAttachmentTableList,
    editAttachmentTable,
    deleteAttachmentTable,
    getAttachmentTableById,
    getAttachmentTableByLeave,
    getAttachmentTableBySignature,
    getAttachmentTableByProfile,
};
