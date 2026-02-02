"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
(() => {
    //  Module Introduction
    /**
     *  توی این بخش دکوریتور های ازمایشی رو برسی میکنیم
     * با اینکه این نسخه از دکوریتور ها قدیمی هستند
     * اما ممکنه توی بخش بیشتری از پروژه های سازمانی مشاهده بشن *
     *
     */
    //  A First Class Decorator
    // توی بخش کانفیگ تایپ اسکریپت باید این بخش رو فعال کنیم
    // "experimentalDecorators": true
    function Logger(target) {
        console.log("Logger Decorator...");
        console.log("Target : ", target);
    }
    let Person = class Person {
        constructor() {
            this.first_name = "ayin mannani";
            console.log("Initializing Person Class...");
        }
    };
    Person = __decorate([
        Logger
    ], Person);
    const person1 = new Person();
    console.log("person1 : ", person1);
    console.log("------------------------------------------");
    // -------------------------------------------------------------------------------
    //   Working with Decorator Factories
    function Logger2() {
        return function (target) {
            console.log("Logger2 Initializing.....");
            console.log("Target2 : ", target);
        };
    }
    let Person2 = class Person2 {
        constructor() {
            this.first_name = "ayin";
            this.last_name = "mannani";
            console.log("Initializing Class Person2...");
        }
    };
    Person2 = __decorate([
        Logger2()
    ], Person2);
    const person2 = new Person2();
    console.log("Person2 Running..", person2);
    console.log("-------------------------------------------------------");
    // ----------------------------------------------------------------
    //Building More Useful Decorators
    // function WriteTemplate(input: { template: string; hookId: string }) {
    //   return function <T extends { new (...args: any[]): { full_name: string } }>(
    //     target: T
    //   ) {
    //     return class extends target {
    //       constructor(..._: any[]) {
    //         super();
    //         const element = document.getElementById(
    //           input.hookId
    //         ) as HTMLDivElement;
    //         if (element) {
    //           element.innerHTML = input.template;
    //           element.querySelector(
    //             "h1"
    //           )!.textContent = `${element.textContent}-${this.full_name}`;
    //         }
    //       }
    //     };
    //   };
    // }
    // @WriteTemplate({ template: "<h1>This is my Decoratores</h1>", hookId: "app" })
    class Person3 {
        constructor() {
            this.full_name = "ayin mannani";
        }
    }
    const person3 = new Person3();
    console.log("-----------------------------------------------------------");
    // --------------------------------------------------------------------------------
    //Adding Multiple Decorators
    //Diving into Property Decorators
    function Log() {
        return function (target, propertyName) {
            console.log("Running Property Decorators...");
            console.log("TRAGET PROPERTY..", target);
            console.log("PROPERTY NAME..", propertyName);
        };
    }
    function Log2() {
        return function (target, name, descriptor) {
            console.log(target);
            console.log(name);
            console.log(descriptor);
        };
    }
    console.log("---------------------------------");
    function Log3() {
        return function (target, name, descriptor) {
            console.log("TTTTTTTTTTTTTTTTTT", target);
            console.log(name);
            console.log(descriptor);
        };
    }
    class Product {
        constructor(title, _price) {
            this.title = title;
            this._price = _price;
        }
        set price(val) {
            if (val > 0) {
                this._price = val;
            }
            else {
                throw new Error("Invalid Price - should Be Positive!");
            }
        }
        getPriceWithTax(tax) {
            return this._price * (1 + tax);
        }
    }
    __decorate([
        Log()
    ], Product.prototype, "title", void 0);
    __decorate([
        Log2()
    ], Product.prototype, "price", null);
    __decorate([
        Log3()
    ], Product.prototype, "getPriceWithTax", null);
    const product1 = new Product("d", 432);
    console.log(product1);
    console.log("---------------------------------");
    //  Accessor & Parameter Decorators
    function LoggerAccessor(target, name, descriptor) {
        console.log("accessor decoirator!");
        console.log(target);
        console.log(name);
        console.log(descriptor);
    }
    class PersonAccessor {
        constructor() {
            this.title = "title";
            this._price = 321;
        }
        set price(val) {
            this._price = val;
        }
    }
    __decorate([
        LoggerAccessor
    ], PersonAccessor.prototype, "price", null);
    const P1 = new PersonAccessor();
    console.log("PERERE : ", P1);
    console.log("-------------------------------------------------");
    function Autobind() {
        return function (target, methodName, descriptor) {
            const originalMethod = descriptor.value;
            const adjDescriptor = {
                configurable: true,
                enumerable: true,
                get() {
                    const boundFn = originalMethod.bind(this);
                    return boundFn;
                },
            };
            return adjDescriptor;
        };
    }
    class Printer {
        constructor() {
            this.message = "this is my message";
        }
        showMessage() {
            console.log(this.message);
        }
    }
    __decorate([
        Autobind()
    ], Printer.prototype, "showMessage", null);
    const printer1 = new Printer();
    const button = document.querySelector("button");
    button.addEventListener("click", printer1.showMessage);
    const registerValidators = {};
    function Required() {
        return function (target, propName) {
            registerValidators[target.constructor.name] = Object.assign(Object.assign({}, registerValidators[target.constructor.name]), { [propName]: ["required"] });
        };
    }
    function PositiveNumber() {
        return function (target, propName) {
            registerValidators[target.constructor.name] = Object.assign(Object.assign({}, registerValidators[target.constructor.name]), { [propName]: ["positive"] });
        };
    }
    function Validate(input) {
        const objValidatorConfig = registerValidators[input.constructor.name];
        if (!objValidatorConfig) {
            return true;
        }
        let isValid = true;
        for (const prop in objValidatorConfig) {
            for (const validator of objValidatorConfig[prop]) {
                switch (validator) {
                    case "required":
                        isValid = isValid && !!input[prop];
                        break;
                    case "positive":
                        isValid = isValid && input[prop] > 0;
                        break;
                }
            }
        }
        return isValid;
    }
    class Course {
        constructor(t, p) {
            this.price = 0;
            this.title = t;
            this.price = p;
        }
    }
    __decorate([
        Required()
    ], Course.prototype, "title", void 0);
    __decorate([
        PositiveNumber()
    ], Course.prototype, "price", void 0);
    const courseForm = document.querySelector("form");
    courseForm === null || courseForm === void 0 ? void 0 : courseForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const title = formData.get("title");
        const price = formData.get("price");
        const createdCourse = new Course(String(title || ""), Number(price || 0));
        if (!Validate(createdCourse)) {
            alert("Invalid Object!!!");
            return;
        }
    });
})();
