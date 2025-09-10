const model = require("../model/attachment_model");
let createAttachmentTable = async (req) => {
  try {
    return await model.create(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getAttachmentTableList = async (req) => {
  try {
    return await model.list(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let editAttachmentTable = async (req) => {
  try {
    return await model.edit(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let deleteAttachmentTable = async (req) => {
  try {
    return await model.del(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getAttachmentTableById = async (req) => {
  try {
    return await model.view(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getAttachmentDropdown = async (req) => {
  try {
    return await model.dropdown(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getAttachmentTableByLeave = async (req) => {
  try {
      return await model.viewByLeave(req);
  } catch (e) {
      throw new Error(e.message);
  }
};
let getAttachmentTableBySignature = async (req) => {
  try {
      return await model.viewBySignature(req);
  } catch (e) {
      throw new Error(e.message);
  }
};
let getAttachmentTableByProfile = async (req) => {
  try {
      return await model.viewByProfile(req);
  } catch (e) {
      throw new Error(e.message);
  }
};
module.exports = {
  getAttachmentTableList,
  getAttachmentTableById,
  createAttachmentTable,
  editAttachmentTable,
  deleteAttachmentTable,
  getAttachmentDropdown,
  getAttachmentTableByLeave,
  getAttachmentTableBySignature,
  getAttachmentTableByProfile,
};
