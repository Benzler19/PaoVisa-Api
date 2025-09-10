const express = require("express");
const router = express.Router();
const controller = require("../../controller/leave_type_controller");

router.post(
    "/getLeaveTypeTableList",
    controller.getLeaveTypeTableList
);

router.post(
    "/getLeaveTypeTableById",
    controller.getLeaveTypeTableById
);

router.post(
    "/createLeaveTypeTable",
    controller.createLeaveTypeTable
);

router.post("/editLeaveTypeTable", controller.editLeaveTypeTable);

router.post(
    "/deleteLeaveTypeTable",
    controller.deleteLeaveTableType
);

module.exports = router;
