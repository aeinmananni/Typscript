"use strict";
(() => {
    const fileSource = {
        path: "sss/ssss/sss/sss",
    };
    const dbSource = {
        connectionUrl: "some-connection-url",
    };
    const loadData = (source) => {
        if (typeof source === "object" && "path" in source) {
            return source.path;
        }
        else if (typeof source === "object" && "connectionUrl" in source) {
            return source.connectionUrl;
        }
        else {
            return false;
        }
    };
    const result = loadData({ path: "upload/images/gallary" });
    console.log("Path Result : ", result);
})();
