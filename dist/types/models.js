"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestStatus = exports.UserRole = void 0;
// User Role Enum
var UserRole;
(function (UserRole) {
    UserRole["RESIDENT"] = "Resident";
    UserRole["TECHNICIAN"] = "Technician";
    UserRole["ADMIN"] = "Admin";
})(UserRole || (exports.UserRole = UserRole = {}));
// Request Status Enum
var RequestStatus;
(function (RequestStatus) {
    RequestStatus["NEW"] = "New";
    RequestStatus["ASSIGNED"] = "Assigned";
    RequestStatus["IN_PROGRESS"] = "In-Progress";
    RequestStatus["RESOLVED"] = "Resolved";
})(RequestStatus || (exports.RequestStatus = RequestStatus = {}));
//# sourceMappingURL=models.js.map