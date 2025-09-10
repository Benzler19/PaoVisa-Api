const model = require("../model/leave_model");
const assignmentModel = require("../model/assignment_model");
const addressModel = require("../model/address_model");
const contactModel = require("../model/contact_model");
const attachmentModel = require("../model/attachment_model");
let createLeaveTable = async (req) => {
  try {
    return await model.create(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableList = async (req) => {
  try {
    return await model.list(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let editLeaveTable = async (req) => {
  try {
    return await model.edit(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let deleteLeaveTable = async (req) => {
  try {
    return await model.del(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableById = async (req) => {
  try {
    return await model.view(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveDropdown = async (req) => {
  try {
    return await model.dropdown(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableListWaitFromLead = async (req) => {
  try {
    return await model.listwaitfromlead(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableListWaitFromDirector = async (req) => {
  try {
    return await model.listwaitfromdirector(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableListWaitFromPresident = async (req) => {
  try {
    return await model.listwaitfrompresident(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableListWaitFromAdminofficer = async (req) => {
  try {
    return await model.listwaitfromadminofficer(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let createLeaveWithAssignmentAndContact = async (req) => {
  try {
    const createLeave = await model.create(req);
    const leave_uuid = createLeave.leave_table_uuid;
    if (
      createLeave.leave_type_table_uuid ==
      "be6e6ef4-8894-44a8-b95c-68531b63c9ac"
    ) {
      const assignmentObject = {
        assignment_code: req.body.assignment_code,
        assignment_name: req.body.assignment_name,
        assignment_date: req.body.assignment_date,
        employee_table_uuid: req.body.employee_assignment_uuid,
        leave_table_uuid: leave_uuid,
        description: req.body.assignment_description,
      };
      console.log("assignmentObject", assignmentObject);
      const createAssignment = await assignmentModel.createByLeave(
        assignmentObject
      );
      console.log("createAssignment", createAssignment);
    }
    const addressObject = {
      address_detail: req.body.address_detail,
      sub_district_table_id: req.body.sub_district_table_id,
      district_table_id: req.body.district_table_id,
      province_table_id: req.body.province_table_id,
    };
    console.log("addressObject", addressObject);
    const createAdaddress = await addressModel.createByLeave(addressObject);
    console.log("createAdaddress", createAdaddress);
    const address_uuid = createAdaddress.address_table_uuid;
    const contactObject = {
      contact_telephone: req.body.contact_telephone,
      contact_email: req.body.contact_email,
      employee_table_uuid: req.body.employee_table_uuid,
      leave_table_uuid: leave_uuid,
      address_table_uuid: address_uuid,
    };
    console.log("contactObject", contactObject);
    const createContact = await contactModel.createByLeave(contactObject);
    console.log("createContact", createContact);
    if (
      createLeave.leave_type_table_uuid ==
      "d3b02d8f-4452-4c5d-b383-030965c7bb9e"
    ) {
      const attachmentObject = {
        file_content: req.body.file_content,
        ref_uuid: leave_uuid,
        ref_type: req.body.ref_type,
      };
      console.log("attachmentObject", attachmentObject);
      const createAttachment = await attachmentModel.createByLeave(
        attachmentObject
      );
      console.log("createAttachment", createAttachment);
    }
    // return {leave : createLeave, assignment : createAssignment}
  } catch (e) {
    throw new Error(e.message);
  }
};

let initialDataDayOfLeave = async (req) => {
  try {
    const daydiff = await model.dayofleave(req);
    let sumVationLeave = 0;
    let sumPersonalLeave = 0;
    let sumSickLeave = 0;
    // let sumdaydiff = 0;
    for (let i = 0; i < daydiff.length; i++) {
      // console.log('infor', daydiff[i].day_diff);
      // sumdaydiff = sumdaydiff + daydiff[i].day_diff;
      // console.log('sum', sumdaydiff);
      if (daydiff[i].leave_type === "ลากิจส่วนตัว") {
        sumPersonalLeave += daydiff[i].day_diff;
      } else if (daydiff[i].leave_type === "ลาพักผ่อน") {
        sumVationLeave += daydiff[i].day_diff;
      } else if (daydiff[i].leave_type === "ลาป่วย") {
        sumSickLeave += daydiff[i].day_diff;
      }
    }
    console.log('sumPersonalLeave',sumPersonalLeave)

    return {sumSickLeave, sumPersonalLeave, sumVationLeave};
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLeaveTableListById = async (req) => {
  try {
    return await model.listById(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

let getLatestLeave = async (req) => {
  console.log('req.body', req.body)
  try {
    return await model.viewLatestLeave(req);
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  createLeaveTable,
  getLeaveTableList,
  editLeaveTable,
  deleteLeaveTable,
  getLeaveTableById,
  getLeaveDropdown,
  getLeaveTableListWaitFromLead,
  getLeaveTableListWaitFromDirector,
  getLeaveTableListWaitFromPresident,
  getLeaveTableListWaitFromAdminofficer,
  createLeaveWithAssignmentAndContact,
  initialDataDayOfLeave,
  getLeaveTableListById,
  getLatestLeave,
};
