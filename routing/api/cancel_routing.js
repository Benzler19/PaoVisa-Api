const express = require("express");
const router = express.Router();
const controller = require("../../controller/cancel_controller");
router.post("/getCancelTableList", controller.getCancelTableList);
router.post("/getCancelTableById", controller.getCancelTableById);
router.post("/createCancelTable", controller.createCancelTable);
router.post("/editCancelTable", controller.editCancelTable);
router.post("/deleteCancelTable", controller.deleteCancelTable);
router.post("/getCancelTableByLeave", controller.getCancelTableByLeave)

module.exports = router;
