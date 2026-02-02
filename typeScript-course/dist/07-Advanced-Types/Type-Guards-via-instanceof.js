"use strict";
(() => {
    class User {
        constructor(name) {
            this.name = name;
        }
        login() {
            return "login";
        }
    }
    class Admin {
        constructor(permissions) {
            this.permissions = permissions;
        }
        scan() {
            return "Scanning...";
        }
    }
    const user = new User("Ali");
    const admin = new Admin(["ban", "restore"]);
    function init(entity) {
        if (entity instanceof User) {
            return entity.login();
        }
        else if (entity instanceof Admin) {
            return entity.scan();
        }
        else {
            return false;
        }
    }
    const RESULT_USER = init(user);
    console.log(RESULT_USER);
    const RESULT_ADMIN = init(admin);
    console.log(RESULT_ADMIN);
})();
