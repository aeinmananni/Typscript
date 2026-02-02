import { permission } from "process";

//Using typeof
type UserName = string;

const userName: UserName = "user1";
console.log(typeof userName);

/**
 * حالا میتونیم به نوع دیگری این رو بسازیم
 *    "12345"وحالا میتونیم ببینیم تایپ ایجاد شده برابر با
 *     قرار دارد
 */

const password = "12345";
type PasswordType = typeof password;

// ----------------------- typeof & A More Useful Example---------------------------

const settings = {
  dificulty: "easy",
  minLevel: 10,
  didStart: false,
  players: ["ayin", "morteza"],
};
// میتونیم از این کدی که نوشتیم در جای دیگری به عوان تایپ ثابت ان استفاده کنیم
// اگر این نوع تایپ به این صورت هم پردازش بشه در واقع تایپ اسکریپت بازهم تایپ هارو به صورت مشتق شده ارائه میده
// پس این اره حل به ما این اجازه رو میده بتونیم راحت تر تایپ هارو واکشی کنیم

type Settings = typeof settings;

function loadData(settings: Settings) {}
loadData(settings);

//---------------------------Extracting Keys with keyof-------------------------------

// خواهد بود keyof تایپ اسکریپت دارای یک اپریتور بنام

type User = {
  firstName: string;
  lastName: string;
  age: number;
};

type UserKey = keyof User;
let validKey: UserKey;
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

const getProps = <T extends object, U extends keyof T>(obj: T, key: U) => {
  const val = obj[key];

  if (val === undefined || val === null) {
    throw new Error("Accessing undfind or null value.");
  }

  return val;
};

const user = { username: "user1", password: "1234" };
const result = getProps(user, "username");
console.log(result);

// ---------------------------------Understanding Indexed Access Types---------------------------------
// نوع دیگری از تایپ های مفید و قاب استفاده
// توی یک تایپ دیگه ای استفاده کنم permission برای مثال میخوام از تایپ

type AppUser = {
  name: string;
  age: number;
  permission: {
    id: string;
    title: string;
    description: string;
  }[];
};

type PermsArrayType = AppUser["permission"]; // به این صورت میتونم از اون ویژگی استفاده کنم

//-----------------------------------------Accessing Array Elements with Indexed Access Types-----------------------------
// خب برای مثال من از این قابلیت استفاده کردم و یک عنصر که شامل ارایه ای از ابجکت ها
//   دادم Perms  است رو بیرون کشیدم و تایپش رو به تایپ
// حالا سوال اینجاست اگر من فقط ابجکت رو بخوام نا ارایه ای از ابکجت هارو باید چه کاری انجام بدم

// میتونیم به این روش عمل کنیم

type PermsObjectType = PermsArrayType[number];
// خب با این روش ما فقط تایپ ابجکت رو دریافت کردم

// یک مثال دیگه مثلا تایپی داریم ارایه از رشته هاست

type Names = string[];

// من فقط تایپ رشته رو میخوام نه ارایه ای از رشته ها

type Name = Names[number];

// -----------------------------------------Introducing Mapped Types----------------------------------------

type Operations1 = {
  add1: (a: number, b: number) => number;
  subtract1: (a: number, b: number) => number;
};

type Results1<T, U> = {
  [k in keyof T]: U;
};

let mathOperations1: Operations1 = {
  add1(a, b) {
    return a + b;
  },
  subtract1(a, b) {
    return a - b;
  },
};

let methResults1: Results1<Operations1, number> = {
  add1: mathOperations1.add1(3, 4),
  subtract1: mathOperations1.subtract1(10, 5),
};

//---------------------------------Readonly Types & Optional Mapping---------------------------------
// خب حالا فرض میکنیم مت  های ما حالت اپشنال دارند
// اگر ما متد هارو اپشنال کنیم دیگه هیچ ایرادی به نزاشتن اونا در متغیر اخر نمیگیره
//این امر وجود متد هارو کاملا سفت و سخت بگیره با قرار دادن این  Results2  اما اگر بخوایم
// میتونیم متد هارو اجباری کنیم -?
type Operations2 = {
  add2: (a: number, b: number) => number;
  subtract2: (a: number, b: number) => number;
};

type Results2<T, U> = {
  readonly [k in keyof T]-?: U;
};

let mathOperations2: Operations2 = {
  add2(a, b) {
    return a + b;
  },
  subtract2(a, b) {
    return a - b;
  },
};

let methResults2: Results2<Operations2, number> = {
  add2: mathOperations2?.add2(3, 4),
  subtract2: mathOperations2?.subtract2(10, 5),
};
// فعال باشه دیگه متغیر قادر به تغییر کردن نیستreadonly اگر قابلیت
// methResults2.add2 = 12;

// ------------------------Exploring Template Literal Types--------------------------

type ReadPermissions = "no-read" | "read";
type WritePersmissions = "no-write" | "write";
type FilePermissions =
  | "no-read-write"
  | "read-no-write"
  | "no-read-no-write"
  | "read-write";

//   new Write Type
// به این صورت میتونیم تایپ بالارو بسازیم

type FilePermission2 = `${ReadPermissions}-${WritePersmissions}`;

type DataFile = {
  data: string;
  permissions: FilePermission2;
};

type DataFileEventNames = `${keyof DataFile}Changes`;

type DataFileEvents = {
  [key in DataFileEventNames]: () => void;
};

// ---------------------------Introducing Conditional Types----------------------------

type StringArray = string[];

type ElementType<T extends any[]> = T[number];
type GetElementType<T> = T extends any[] ? T[number] : T;

// نوع دیگری که میتونیم این رو پیاده سازی کنیم
let text = 1;
type Example1 = ElementType<StringArray>;
type Example2 = GetElementType<StringArray>;
type Example3 = GetElementType<typeof text>;

// --------------------------------Conditional Types - Another Example--------------------------------

type FullnamePerson = { firstName: string; lastName: string };
type FullNameOrNothing<T> = T extends FullnamePerson ? string : never;

const getFullName = <T extends object>(person: T): FullNameOrNothing<T> => {
  if ("firstName" in person && "lastName" in person) {
    return `${person.firstName} ${person.lastName}` as FullNameOrNothing<T>;
  }
  throw new Error("No firstname and / or lastname found!!");
};

getFullName({ firstName: "ali", lastName: "hossini" });

// ----------------------------------------------Making Sense of the infer Keyword--------------------------------

const add = (a: number, b: number) => {
  return a + b;
};

type AddFunction = typeof add;
type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

const ADDFUNCTION: ReturnValueType<AddFunction> = add(32, 45);

console.log(ADDFUNCTION);

// ----------------------------------TypeScript's Got You Covered Built-in Utility Types----------------------------------
