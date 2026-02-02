"use strict";
(() => {
    let Rols;
    (function (Rols) {
        Rols["ADMIN"] = "admin";
        Rols["USER"] = "user";
        Rols["GUEST"] = "Guest";
    })(Rols || (Rols = {}));
    let USERS_ROLS = Rols["ADMIN"];
    console.log("User_rols  : ", USERS_ROLS);
})();
