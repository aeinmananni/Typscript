(() => {
  interface User_Interface {
    firstName: string;
    lastName: string;
    userName: string;
    password: string;

    fullName(): string;
    getAthenticatable(): string;
  }

  let user: User_Interface = {
    firstName: "ali",
    lastName: "rostami",
    userName: "user1",
    password: "1234",

    fullName() {
      return `Hello My name is ${this.firstName}-${this.lastName} `;
    },

    getAthenticatable() {
      return `${this.userName}-${this.password}`;
    },
  };

  console.log("fullName Methods : ", user.fullName());
  console.log("getAthenticatable Methods : ", user.getAthenticatable());
  // ----------------------------------------------------------------------

  class User implements User_Interface {
    firstName: string;
    lastName: string;
    userName: string;
    password: string;

    constructor({
      firstName,
      lastName,
      userName,
      password,
    }: {
      firstName: string;
      lastName: string;
      userName: string;
      password: string;
    }) {
      this.firstName = firstName;
      this.lastName = lastName;
      this.userName = userName;
      this.password = password;
    }
    fullName(): string {
      return `my name is ${this.firstName}-${this.lastName}`;
    }
    getAthenticatable(): string {
      return `${this.userName}-${this.password}`;
    }
  }

  const User1 = new User({
    firstName: "ali",
    lastName: "Rostami",
    userName: "user1",
    password: "12345",
  });

  console.log(User1.fullName());
})();
