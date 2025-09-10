const express = require("express");
const router = express.Router();
const controller = require("../../controller/document_status_controller");
router.post(
  "/getDocumentStatusTableList",
  controller.getDocumentStatusTableList
);
router.post(
  "/getDocumentStatusTableById",
  controller.getDocumentStatusTableById
);
router.post("/createDocumentStatusTable", controller.createDocumentStatusTable);
router.post("/editDocumentStatusTable", controller.editDocumentStatusTable);
router.post("/deleteDocumentStatusTable", controller.deleteDocumentStatusTable);
router.post("/InitialDataStatusDraft", controller.InitialDataStatusDraft);
router.post("/InitialDataStatusWaitFromLead", controller.InitialDataStatusWaitFromLead);
router.post("/InitialDataStatusLeadApprove", controller.InitialDataStatusLeadApprove);
router.post("/InitialDataStatusLeadDisapproval", controller.InitialDataStatusLeadDisapproval);
router.post("/InitialDataStatusWaitFromDirector", controller.InitialDataStatusWaitFromDirector);
router.post("/InitialDataStatusDirectorApprove", controller.InitialDataStatusDirectorApprove);
router.post("/InitialDataStatusDirectorDisapproval", controller.InitialDataStatusDirectorDisapproval);
router.post("/InitialDataStatusPresidentApprove", controller.InitialDataStatusPresidentApprove);
router.post("/InitialDataStatusPresidentDisapproval", controller.InitialDataStatusPresidentDisapproval);
router.post("/InitialDataStatusComplete", controller.InitialDataStatusComplete);
router.post("/InitialDataStatusCancel", controller.InitialDataStatusCancel);

module.exports = router;
