"use strict";
(() => {
    const inputEl = document.getElementById("user_name");
    const formEl = document.getElementById("form");
    formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        console.log(inputEl.value);
    });
})();
