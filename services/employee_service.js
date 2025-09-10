const model = require("../model/employee_model");
const contactModel = require("../model/contact_model");
const addressModel = require("../model/address_model");
const attachmentModel = require("../model/attachment_model");
const { EmployeeType } = require("../shared/constants/enumConstants");
let createEmployeeTable = async (req) => {
  try {
    return await model.create(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getEmployeeTableList = async (req) => {
  try {
    return await model.list(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let editEmployeeTable = async (req) => {
  try {
    return await model.edit(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let deleteEmployeeTable = async (req) => {
  try {
    return await model.del(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getEmployeeTableById = async (req) => {
  try {
    return await model.view(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getEmployeeDropdown = async (req) => {
  try {
    return await model.dropdown(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let createEmployeeTableWithContact = async (req) => {
  try {
    const createdEmployee = await model.create(req);
    // console.log("createdEmployee", createdEmployee);
    const employee_uuid = createdEmployee.employee_table_uuid;
    const addressObject = {
      address_detail: req.body.address_detail,
      sub_district_table_id: req.body.sub_district_table_id,
      district_table_id: req.body.district_table_id,
      province_table_id: req.body.province_table_id,
    };
    // console.log("addressObject", addressObject);
    const createAdaddress = await addressModel.createByEmployee(addressObject);
    const address_uuid = createAdaddress.address_table_uuid;
    const contactObject = {
      contact_telephone: req.body.contact_telephone,
      contact_email: req.body.contact_email,
      employee_table_uuid: employee_uuid,
      address_table_uuid: address_uuid,
      ref_uuid: employee_uuid,
      is_primary: true,
    };
    // console.log("contactObject", contactObject);
    const createContact = await contactModel.createByEmployee(contactObject);
    const attachmentObject = [
      {
        file_content: req.body.base64StringFirst,
        ref_uuid: employee_uuid,
        ref_type: 1,
      },
      {
        file_content: req.body.signatureImage,
        ref_uuid: employee_uuid,
        ref_type: 2,
      },
    ];
    console.log("base64StringFirst",req.base64StringFirst);
    console.log("signatureImage",req.signatureImage);
    console.log("attachment",attachmentObject);
    // const createAttachment = await attachmentModel.createByEmployee(
    //   attachmentObject
    // );
    // console.log("attachmentObject", createAttachment);
    // return {employee: createdEmployee, contact: createdContact}
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  getEmployeeTableList,
  getEmployeeTableById,
  createEmployeeTable,
  editEmployeeTable,
  deleteEmployeeTable,
  getEmployeeDropdown,
  createEmployeeTableWithContact,
};
