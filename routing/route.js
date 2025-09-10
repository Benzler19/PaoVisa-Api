const express = require("express")
const jwt = require("jsonwebtoken")

const route = express()

//#region Require Section
const authen_router = require("./api/authen_route")
const user_router = require("./api/user_routing")
const employee_router = require("./api/employee_routing")
const leaveType_router = require("./api/leave_type_table_routing")
const department_router = require("./api/department_routing")
const holiday_router = require("./api/holiday_route")
const assignment_router = require("./api/assignment_routing")
const contact_router = require("./api/contact_routing")
const fiscalYear_router = require("./api/fiscal_year_routing")
const position_router = require("./api/position_routing")
const leave_router = require("./api/leave_routing")
const documentStatus_router = require("./api/document_status_routing")
const address_router = require("./api/address_routing")
const amountLeave_router = require("./api/amount_leave_routing")
const province_router = require("./api/province_routing")
const district_router = require("./api/district_routing")
const sub_district_router = require("./api/sub_district_routing")
const prefix_router = require("./api/prefix_routing")
const bureaus_router = require("./api/bureaus_routing")
const cancel_router = require("./api/cancel_routing")
const attachment_router = require("./api/attachment_routing")
const role_router = require("./api/role_routing")

//#endregion

//#region use
route.use("/api/auth", authen_router)
route.use("/api/User", user_router)
route.use("/api/employeeTable", employee_router)
route.use("/api/leaveTypeTable", authenticateToken, leaveType_router)
// route.use("/api/departmentTable", authenticateToken, department_router)
route.use("/api/holidayTable", holiday_router)
route.use("/api/assignmentTable", assignment_router)
route.use("/api/contactTable", contact_router)
route.use("/api/fiscalYearTable", fiscalYear_router)
route.use("/api/leaveTypeTable", leaveType_router)
route.use("/api/departmentTable", department_router)
route.use("/api/positionTable", position_router)
route.use("/api/leaveTable", leave_router)
route.use("/api/documentStatusTable", documentStatus_router)
route.use("/api/addressTable", address_router)
route.use("/api/amountLeaveTable", amountLeave_router)
route.use("/api/provinceTable", province_router)
route.use("/api/destrictTable", district_router)
route.use("/api/subDistrictTable", sub_district_router)
route.use("/api/prefixTable", prefix_router)
route.use("/api/bureausTable", bureaus_router)
route.use("/api/cancelTable", cancel_router)
route.use("/api/attachmentTable", attachment_router)
route.use("/api/roleTable", role_router)
//#endregion

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"]
  if (authHeader == null) {
    throw new Error()
  }
  const token = authHeader.split(" ")[0]

  if (token == null) return res.sendStatus(401)

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403)
    }
    req.user = user
    next()
  })
}

module.exports = route
console.log("route is running")
