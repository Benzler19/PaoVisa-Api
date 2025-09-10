const express = require("express");
const router = express.Router();
const controller = require("../../controller/provicne_controller");

router.post(
    "/getProvinceDropDown",
    controller.getProvinceDropDown
);

module.exports = router;
