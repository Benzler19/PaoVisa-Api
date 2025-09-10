const express = require("express");
const router = express.Router();
const controller = require("../../controller/fiscal_year_controller");
router.post(
    "/getFiscalYearTableList",
    controller.getFiscalYearTableList
);
router.post(
    "/getFiscalYearTableById",
    controller.getFiscalYearTableById
);
router.post(
    "/createFiscalYearTable",
    controller.createFiscalYearTable
);
router.post("/editFiscalYearTable", controller.editFiscalYearTable);
router.post(
    "/deleteFiscalYearTable",
    controller.deleteFiscalYearTable
);
module.exports = router;
