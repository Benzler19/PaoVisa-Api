const holidayService = require("../services/holiday_service");
const respons = require("../shared/tools/respons_handler");
let createHolidayTable = async (req, res) => {
  try {
    res.status(200).json(await holidayService.createHolidayTable(req));
  } catch (e) {
    respons.getErrorCreate(e.message, req, res);
  }
};
let getHolidayTableList = async (req, res) => {
  try {
    res.status(200).json(await holidayService.getHolidayTableList(req, res));
  } catch (e) {
    respons.getErrorList(e.message, req, res);
  }
};
let editHolidayTable = async (req, res) => {
  try {
    res.status(200).json(await holidayService.editHolidayTable(req));
  } catch (e) {
    respons.getErrorEdit(e.message, req, res);
  }
};
let deleteHolidayTable = async (req, res) => {
  try {
    res.status(200).json(await holidayService.deleteHolidayTable(req));
  } catch (e) {
    respons.getErrorDelete(e.message, req, res);
  }
};
let getHolidayTableById = async (req, res) => {
  try {
    res.status(200).json(await holidayService.getHolidayTableById(req));
  } catch (e) {
    respons.getErrorView(e.message, req, res);
  }
};
module.exports = {
createHolidayTable,
getHolidayTableList,
editHolidayTable,
deleteHolidayTable,
getHolidayTableById
}