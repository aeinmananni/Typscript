(() => {
  class User1 {
    constructor(private firstName: string, private lastName: string) {
      this.firstName = firstName;
      this.lastName = lastName;
    }

    get fullName() {
      return `my fullName is ${this.firstName}-${this.lastName}`;
    }
  }

  const user1 = new User1("ali", "rahimi");
  console.log("user1 : ", user1.fullName);

  console.log("-----------------------------------------");

  class User2 {
    private _firstName: string = "";
    private _lastName: string = "";

    set firstName(firstName: string) {
      if (firstName === "") {
        throw new Error("invalid Name");
      }
      this._firstName = firstName;
    }
    set lastName(lastName: string) {
      if (lastName === "") {
        throw new Error("Invalid lastName");
      }
      this._lastName = lastName;
    }

    get fullName() {
      return `my fullName is ${this._firstName}-${this._lastName}`;
    }

    static version = "17.65";
  }
  const user2 = new User2();
  user2.firstName = "ayin";
  user2.lastName = "mannani";
  console.log(user2.fullName);

  console.log("Static Methd : ", User2.version);
})();
