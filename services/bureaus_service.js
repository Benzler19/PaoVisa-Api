const model = require("../model/bureaus_model");

let getBureausDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    getBureausDropdown,
};
