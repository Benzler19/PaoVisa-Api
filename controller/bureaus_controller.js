const BureausService = require("../services/bureaus_service");
const respons = require("../shared/tools/respons_handler");

let getBureausDropdown = async (req, res) => {
    try {
        res.status(200).json(await BureausService.getBureausDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    getBureausDropdown
};
