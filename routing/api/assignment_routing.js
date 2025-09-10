const express = require("express");
const router = express.Router();
const controller = require("../../controller/assignment_controller");
router.post(
  "/getAssignmentTableList",
  controller.getAssignmentTableList
);
router.post(
  "/getAssignmentTableById",
  controller.getAssignmentTableById
);
router.post(
  "/createAssignmentTable",
  controller.createAssignmentTable
);
router.post("/editAssignmentTable", controller.editAssignmentTable);
router.post(
  "/deleteAssignmentTable",
  controller.deleteAssignmentTable
);
router.post(
  "/getAssignmentTableByLeave",
  controller.getAssignmentTableByLeave
);
router.post(
  "/getAssignmentTableByEmployee",
  controller.getAssignmentTableByEmployee
);

module.exports = router;
