const express = require("express");
const router = express.Router();
const controller = require("../../controller/leave_controller");

router.post("/getLeaveTableList", controller.getLeaveTableList);

router.post("/getLeaveTableById", controller.getLeaveTableById);

router.post("/createLeaveTable", controller.createLeaveTable);

router.post("/editLeaveTable", controller.editLeaveTable);

router.post("/deleteLeaveTable", controller.deleteLeaveTable);

router.post(
  "/getLeaveTableListWaitFromLead",
  controller.getLeaveTableListWaitFromLead
);

router.post(
  "/getLeaveTableListWaitFromDirector",
  controller.getLeaveTableListWaitFromDirector
);

router.post(
  "/getLeaveTableListWaitFromPresident",
  controller.getLeaveTableListWaitFromPresident
);

router.post(
  "/getLeaveTableListWaitFromAdminofficer",
  controller.getLeaveTableListWaitFromAdminofficer
);

router.post("/getLeaveTypeDropDown", controller.getLeaveTypeDropDown);

router.post("/createLeaveWithAssignmentAndContact", controller.createLeaveWithAssignmentAndContact);

router.post("/initialDataDayOfLeave", controller.initialDataDayOfLeave);

router.post("/getLeaveTableListById", controller.getLeaveTableListById);

router.post("/getLatestLeave", controller.getLatestLeave);

module.exports = router;
