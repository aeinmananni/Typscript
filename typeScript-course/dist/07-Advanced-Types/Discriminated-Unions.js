"use strict";
(() => {
    console.log("Discriminated-Unions");
    const loadData = (source) => {
        if (source.type === "FILE" && "path" in source) {
            return source.path;
        }
        else if (typeof source === "object" && "connectionUrl" in source) {
            return source.connectionUrl;
        }
        else {
            return false;
        }
    };
    const result = loadData({ type: "FILE", path: "upload/images/gallary" });
    console.log("Path Result : ", result);
})();
