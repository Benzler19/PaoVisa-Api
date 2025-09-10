const express = require("express");
const router = express.Router();
const controller = require("../../controller/contact_controller");
router.post(
  "/getContactTableList",
  controller.getContactTableList
);
router.post(
  "/getContactTableById",
  controller.getContactTableById
);
router.post(
  "/createContactTable",
  controller.createContactTable
);
router.post(
    "/editContactTable", 
    controller.editContactTable);
router.post(
  "/deleteContactTable",
  controller.deleteContactTable
);
router.post(
  "/getContactTableByEmployee",
  controller.getContactTableByEmployee
);
router.post(
  "/getContactWithUser",
  controller.getContactWithUser
);
router.post(
  "/createContactWithEmployeeTable",
  controller.createContactWithEmployeeTable
)
router.post(
  "/deleteContactWithAddressTable",
  controller.deleteContactWithAddressTable
)
router.post(
  "/getContactfromCreateLeave",
  controller.getContactfromCreateLeave
)
router.post(
  "/getContactTableByLeave",
  controller.getContactTableByLeave
)
router.post("/editContactWithEmployeeTable",controller.editContactWithEmployeeTable)

module.exports = router;
