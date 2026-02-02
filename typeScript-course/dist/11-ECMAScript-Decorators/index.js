"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
(() => {
    // What Are Decorators And ECMAScript Decorators vs Experimental Decorators
    /**
     * درواقع دکوریتور ها کد هایی هستند که ما ان هارو مینویسیم و میتونن با متد های دیگه تعامل کنن
     * درواقع متد هایی که تشکیل میشود برای تغییر و یا تعریف یک عملکرد در یک کلاس
     * target:
     *        کلاسی است که ما دکوریتور هارو به اون وصل کردیم
     * ctx:
     *      کانتکست در پارامتر دوم زمینه یک شی و اطلاعات
     *      مربوط به ان است
     *  Target :  [class Person] => تارگت نام کلاسی هست که دکوریتور رو بهش متصل کردیم
     *
     *  Context :  {
  [serve]   kind: 'class', => نوعی که دکوریتور بهش وصل شده
  [serve]   name: 'Person', => نام کلاسی که دکوریتور بهش وصل شده
  [serve]   metadata: undefined, => اطلاعات اضافی که یک کلاس میتونه در اختیار داشته باشه
  [serve]   addInitializer: [Function (anonymous)]
  [serve] }
  [serve]   name: 'Person',
  [serve]   metadata: undefined,
  [serve]   addInitializer: [Function (anonymous)]
  [serve] }
  
  
  ------------------------------------------------------------------
  خب ما درواقع زمانی از دکوریتور ها استفاده میکنیم که بخواهیم قابلیتی داخل اون کلاس رو تغییر بدیم یا اصلا بخوایم خوده کلاس رو تغییر بدیم
    
    
    T extends new (...args:any[]) => any نشان دهنده این است که میخوایم با یک کلاس در ارتباط باشیم
  
    ...args:any[] : به این معنی که هر استلال سازنده خودش رو میپذیره
  
    پس در نسخه پایین میبینیم ما تلاش کردیم نسخه جدیدی از یک کلاس رو جایگزین کلاس فعلی کنیم
    و درواقع میبینیم پراپرتی جدید به کلاس ما اضافه شده است
     */
    // Exploring Different Types of Decorators
    // Building a First Decorator
    // Building a Class Decorators That Edits a Class
    function logger(target, ctx) {
        console.log("*logger decorator*");
        console.log("Target : ", target);
        console.log("Context : ", ctx);
        return class extends target {
            constructor() {
                super(...arguments);
                this.age = 35;
            }
        };
    }
    let Person = class Person {
        constructor() {
            this.name = "ayin";
        }
        greet() {
            console.log(`Hi my name is : ${this.name}`);
        }
    };
    Person = __decorate([
        logger
    ], Person);
    const student1 = new Person();
    console.log("Students : ", student1);
    console.log("--------------------------------------------------------------------------------");
    // -------------------------------Understanding Decorator Code Execution Order----------------------------------------
    function logger2(target, ctx) {
        return class extends target {
            constructor(...args) {
                super(...args);
                console.log("Class constructor");
                console.log(this);
            }
        };
    }
    let Person2 = class Person2 {
        constructor() {
            this.name = "ayin";
        }
        greet() {
            return `my name is person2 ${this.name}`;
        }
    };
    Person2 = __decorate([
        logger2
    ], Person2);
    const student2 = new Person2();
    console.log("Class Person2 : ", student2);
    //     output =>
    //         [serve] Class constructor
    // [serve] Person2 { name: 'ayin' }
    // [serve] Class Person2 :  Person2 { name: 'ayin' }
    console.log("----------------------------------------------------------------");
    // ----------------------------------------Creating a Method Decorator--------------------------------------------------
    function autobind(target, ctx) {
        // رو طوری حل کنیم که بشه توی تمام کلاس ها از این قابلیت استفاه کرد this خب حالا میخوایم مشکل بایند شدن
        //   ctx.addInitializer => یک روش افرزودنی ابزار است
        console.log(target);
        console.log(ctx);
        ctx.addInitializer(function () {
            this[ctx.name] = this[ctx.name].bind(this);
        });
        // در واقع داریم با این کار روش جدید را جایگزین میکنیم
        return function () {
            console.log("applayed tatget binding...");
            return target.apply(this);
        };
    }
    class Person3 {
        constructor() {
            this.name = "ayin";
        }
        greet() {
            return `Hi ${this.name}`;
        }
    }
    __decorate([
        autobind
    ], Person3.prototype, "greet", null);
    const student3 = new Person3();
    const greet = student3.greet;
    console.log(greet());
    console.log("----------------------------------------------");
    // ----------------------------------Introducing the Field Decorator-------------------
    // پس ما با استفاده از روش پایین میتونیم مقدایر فیلد های خودمون رو تغییر بدیم با توجه به سیاست
    // توی هر پروژه ای که داریم
    // Building Configurable Decorators with Factories
    //   خب حالا بیاین جوری تصور کنیم که میخوایم مقدار دیفالتی رو از ورودی دکوریتور تنظیم کنیم
    function replacer(initvalue) {
        return function fieldLogger(target, ctx) {
            console.log(target);
            console.log(ctx);
            return (initialvalue) => {
                console.log("initialvalue Field :", initialvalue);
                return initvalue;
            };
        };
    }
    class Person4 {
        constructor() {
            this.firstName = "Ayin mannani";
        }
        greet() {
            return `sqy hi ${this.firstName}`;
        }
    }
    __decorate([
        replacer("this is a default value...")
    ], Person4.prototype, "firstName", void 0);
    const student4 = new Person4();
    console.log(student4);
    console.log("---------------------------------------------------");
})();
