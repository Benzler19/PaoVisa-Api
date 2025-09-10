const express = require("express");
const router = express.Router();
const controller = require("../../controller/holiday_controller");
router.post(
  "/getHolidayTableList",
  controller.getHolidayTableList
);
router.post(
  "/getHolidayTableById",
  controller.getHolidayTableById
);
router.post(
  "/createHolidayTable",
  controller.createHolidayTable
);
router.post("/editHolidayTable", controller.editHolidayTable);
router.post(
  "/deleteHolidayTable",
  controller.deleteHolidayTable
);
module.exports = router;
