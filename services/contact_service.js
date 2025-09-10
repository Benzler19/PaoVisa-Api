const model = require("../model/contact_model")
const userModel = require("../model/user_model")
const employeeModel = require("../model/employee_model")
const addressModel = require("../model/address_model")

let createContactTable = async (req) => {
  try {
    return await model.create(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactTableList = async (req) => {
  try {
    return await model.list(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let editContactTable = async (req) => {
  console.log("req edit", req.body)
  try {
    return await model.edit(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let deleteContactTable = async (req) => {
  try {
    return await model.del(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactTableById = async (req) => {
  try {
    return await model.view(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactDropdown = async (req) => {
  try {
    return await model.dropdown(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactTableByEmployee = async (req) => {
  try {
    return await model.viewByEmployee(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactWithUser = async (req) => {
  console.log(req.body.primaryKey)
  try {
    const userResult = await userModel.view(req)
    return await model.ViewContactWithUser(userResult.employee_table_uuid)
  } catch (e) {
    throw new Error(e.message)
  }
}

let createContactWithEmployeeTable = async (req) => {
  try {
    const addressObject = {
      sub_district_table_id: req.body.sub_district_table_id,
      district_table_id: req.body.district_table_id,
      province_table_id: req.body.province_table_id,
    }
    const createAdaddress = await addressModel.createNoBody(addressObject)
    const userResult = await userModel.view(req)
    const allData = await model.ViewContactWithUser(
      userResult.employee_table_uuid
    )
    const isPrimaryData = allData.filter((data) => data.is_primary);
    req.body.employee_table_uuid = userResult.employee_table_uuid
    req.body.address_table_uuid = createAdaddress.address_table_uuid
    const createdContact = await model.create(req)
    if (req.body.is_primary === true) {
      for (const data of isPrimaryData) {
        Object.assign(req.body, { ...data, is_primary: false }); 
        await model.edit(req); 
      }
    }
    return { adaddress: createAdaddress, contact: createdContact }
  } catch (e) {
    throw new Error(e.message)
  }
}

let deleteContactWithAddressTable = async (req) => {
  try {
    const deleteAddress = await addressModel.del(req)
    const deleteContact = await model.del(req)
    return { adaddress: deleteAddress, contact: deleteContact }
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactfromCreateLeave = async (req) => {
  try {
    return await model.ViewContacfromCreateLeave(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getContactTableByLeave = async (req) => {
  try {
    return await model.viewByLeave(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let editContactWithEmployeeTable = async (req) => {
  try {
   
    const userResult = await userModel.view(req)
    const allData = await model.ViewContactWithUser(
      userResult.employee_table_uuid
    )
    const isPrimaryData = allData.filter((data) => data.is_primary);
    const editNewContact = await model.edit(req)
    if (req.body.is_primary === true) {
      for (const data of isPrimaryData) {
        Object.assign(req.body, { ...data, is_primary: false }); 
        await model.edit(req); 
      }
    }
    return { Contact: editNewContact}
  } catch (e) {
    throw new Error(e.message)
  }
}

module.exports = {
  getContactTableList,
  getContactTableById,
  createContactTable,
  editContactTable,
  deleteContactTable,
  getContactDropdown,
  getContactTableByEmployee,
  getContactWithUser,
  createContactWithEmployeeTable,
  deleteContactWithAddressTable,
  getContactfromCreateLeave,
  getContactTableByLeave,
  editContactWithEmployeeTable,
}
