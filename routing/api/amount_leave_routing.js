const express = require("express");
const router = express.Router();
const controller = require("../../controller/amount_leave_controller");
router.post(
    "/getAmountLeaveTableList",
    controller.getAmountLeaveTableList
);
router.post(
    "/getAmountLeaveTableById",
    controller.getAmountLeaveTableById
);
router.post(
    "/createAmountLeaveTable",
    controller.createAmountLeaveTable
);
router.post("/editAmountLeaveTable", controller.editAmountLeaveTable);
router.post(
    "/deleteAmountLeaveTable",
    controller.deleteAmountLeaveTable
);
module.exports = router;
