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

  function Logger(target: Function) {
    console.log("Logger Decorator...");
    console.log("Target : ", target);
  }

  @Logger
  class Person {
    public first_name: string = "ayin mannani";

    constructor() {
      console.log("Initializing Person Class...");
    }
  }

  const person1 = new Person();

  console.log("person1 : ", person1);
  console.log("------------------------------------------");
  // -------------------------------------------------------------------------------

  //   Working with Decorator Factories

  function Logger2() {
    return function (target: Function) {
      console.log("Logger2 Initializing.....");
      console.log("Target2 : ", target);
    };
  }

  @Logger2()
  class Person2 {
    public first_name: string = "ayin";
    public last_name: string = "mannani";

    constructor() {
      console.log("Initializing Class Person2...");
    }
  }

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
    public full_name: string = "ayin mannani";
  }
  const person3 = new Person3();
  console.log("-----------------------------------------------------------");

  // --------------------------------------------------------------------------------
  //Adding Multiple Decorators
  //Diving into Property Decorators

  function Log() {
    return function (target: any, propertyName: string) {
      console.log("Running Property Decorators...");
      console.log("TRAGET PROPERTY..", target);
      console.log("PROPERTY NAME..", propertyName);
    };
  }

  function Log2() {
    return function (
      target: any,
      name: string,
      descriptor: PropertyDescriptor
    ) {
      console.log(target);
      console.log(name);
      console.log(descriptor);
    };
  }

  console.log("---------------------------------");
  function Log3() {
    return function (
      target: any,
      name: string,
      descriptor: PropertyDescriptor
    ) {
      console.log("TTTTTTTTTTTTTTTTTT", target);
      console.log(name);
      console.log(descriptor);
    };
  }
  class Product {
    @Log()
    public title: string;
    private _price: number;

    constructor(title: string, _price: number) {
      this.title = title;
      this._price = _price;
    }
    @Log2()
    set price(val: number) {
      if (val > 0) {
        this._price = val;
      } else {
        throw new Error("Invalid Price - should Be Positive!");
      }
    }
    @Log3()
    getPriceWithTax(tax: number) {
      return this._price * (1 + tax);
    }
  }

  const product1 = new Product("d", 432);
  console.log(product1);

  console.log("---------------------------------");
  //  Accessor & Parameter Decorators

  function LoggerAccessor(
    target: any,
    name: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("accessor decoirator!");
    console.log(target);
    console.log(name);
    console.log(descriptor);
  }

  class PersonAccessor {
    public title: string = "title";
    private _price: number = 321;

    @LoggerAccessor
    set price(val: number) {
      this._price = val;
    }
  }

  const P1 = new PersonAccessor();
  console.log("PERERE : ", P1);
  console.log("-------------------------------------------------");

  function Autobind() {
    return function (
      target: any,
      methodName: string,
      descriptor: PropertyDescriptor
    ) {
      const originalMethod = descriptor.value;
      const adjDescriptor: PropertyDescriptor = {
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
    public message: string = "this is my message";
    @Autobind()
    showMessage() {
      console.log(this.message);
    }
  }

  const printer1 = new Printer();

  const button = document.querySelector("button")!;
  button.addEventListener("click", printer1.showMessage);

  // ------------------------------------------------------------
  // Validation with Decorators - First Steps

  interface ValidatorConfig {
    [property: string]: {
      [validatableProp: string]: string[];
    };
  }

  const registerValidators: ValidatorConfig = {};

  function Required() {
    return function (target: any, propName: string) {
      registerValidators[target.constructor.name] = {
        ...registerValidators[target.constructor.name],
        [propName]: ["required"],
      };
    };
  }

  function PositiveNumber() {
    return function (target: any, propName: string) {
      registerValidators[target.constructor.name] = {
        ...registerValidators[target.constructor.name],
        [propName]: ["positive"],
      };
    };
  }

  function Validate(input: any) {
    const objValidatorConfig = registerValidators[input.constructor.name];
    if (!objValidatorConfig) {
      return true;
    }
    let isValid: boolean = true;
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
    @Required()
    public title: string;
    @PositiveNumber()
    public price: number = 0;

    constructor(t: string, p: number) {
      this.title = t;
      this.price = p;
    }
  }

  const courseForm = document.querySelector("form") as HTMLFormElement;
  courseForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const title = formData.get("title");
    const price = formData.get("price");

    const createdCourse = new Course(String(title || ""), Number(price || 0));

    if (!Validate(createdCourse)) {
      alert("Invalid Object!!!");
      return;
    }
  });
})();
