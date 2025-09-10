const express = require("express");
const router = express.Router();
const controller = require("../../controller/bureaus_controller");

router.post("/getBureausDropdown", controller.getBureausDropdown);
module.exports = router;
