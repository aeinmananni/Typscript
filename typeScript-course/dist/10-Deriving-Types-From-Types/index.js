"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const userName = "user1";
console.log(typeof userName);
/**
 * حالا میتونیم به نوع دیگری این رو بسازیم
 *    "12345"وحالا میتونیم ببینیم تایپ ایجاد شده برابر با
 *     قرار دارد
 */
const password = "12345";
// ----------------------- typeof & A More Useful Example---------------------------
const settings = {
    dificulty: "easy",
    minLevel: 10,
    didStart: false,
    players: ["ayin", "morteza"],
};
function loadData(settings) { }
loadData(settings);
let validKey;
validKey = "firstName";
validKey = "lastName";
validKey = "age";
// چرا این ویژگی میتونه مفید باشه
/**
 *  خب برای مثال اگر بخوایم یک فانکشنی داشته باشیم که پراپ هارو دریافت کنه
 * این تابع باید انتظار دوتا پارمتر رو داشته باشه
 * یک شی
 * و کلید
 * پس ما اگر رودی اول رو یک ابجکت بدیم و وردی دوم کلید های مربوط به اون باشن میتونیم با این روش
 * جلوی اررور های احتمالی رو بگریم
 *
 *
 *
 */
const getProps = (obj, key) => {
    const val = obj[key];
    if (val === undefined || val === null) {
        throw new Error("Accessing undfind or null value.");
    }
    return val;
};
const user = { username: "user1", password: "1234" };
const result = getProps(user, "username");
console.log(result);
let mathOperations1 = {
    add1(a, b) {
        return a + b;
    },
    subtract1(a, b) {
        return a - b;
    },
};
let methResults1 = {
    add1: mathOperations1.add1(3, 4),
    subtract1: mathOperations1.subtract1(10, 5),
};
let mathOperations2 = {
    add2(a, b) {
        return a + b;
    },
    subtract2(a, b) {
        return a - b;
    },
};
let methResults2 = {
    add2: mathOperations2 === null || mathOperations2 === void 0 ? void 0 : mathOperations2.add2(3, 4),
    subtract2: mathOperations2 === null || mathOperations2 === void 0 ? void 0 : mathOperations2.subtract2(10, 5),
};
// نوع دیگری که میتونیم این رو پیاده سازی کنیم
let text = 1;
const getFullName = (person) => {
    if ("firstName" in person && "lastName" in person) {
        return `${person.firstName} ${person.lastName}`;
    }
    throw new Error("No firstname and / or lastname found!!");
};
getFullName({ firstName: "ali", lastName: "hossini" });
// ----------------------------------------------Making Sense of the infer Keyword--------------------------------
const add = (a, b) => {
    return a + b;
};
const ADDFUNCTION = add(32, 45);
console.log(ADDFUNCTION);
// ----------------------------------TypeScript's Got You Covered Built-in Utility Types----------------------------------
