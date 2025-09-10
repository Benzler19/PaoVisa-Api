const express = require("express");
const router = express.Router();
const controller = require("../../controller/district_controller");

router.post(
    "/getDistrictDropDown",
    controller.getDistrictDropDown
);

router.post(
    "/getDistrictDropdownByProvince",
    controller.getDistrictDropdownByProvince
);


module.exports = router;
