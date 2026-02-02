(() => {
  class User {
    protected firstName: string;
    protected lastName: string;

    constructor(parent_value: { firstName: string; lastName: string }) {
      this.firstName = parent_value.firstName;
      this.lastName = parent_value.lastName;
    }

    get fullName() {
      return `my name is ${this.firstName}-${this.lastName}`;
    }
  }

  class Student extends User {
    private score: number;
    private nashnalCode: string;
    private level: number;
    constructor(student_value: {
      firstName: string;
      lastName: string;
      score: number;
      nashnalCode: string;
      level: number;
    }) {
      super({
        firstName: student_value.firstName,
        lastName: student_value.lastName,
      });
      this.score = student_value.score;
      this.nashnalCode = student_value.nashnalCode;
      this.level = student_value.level;
    }

    override get fullName() {
      return `${super.fullName} Score Match by Number ${
        this.score
      } Nashnality Student ${this.nashnalCode} Level Accessbulity ${
        this.level
      }`;
    }

    getMeFullNameWithProtectedRol() {
      return `in Protected Rols Valid ${this.firstName}-${this.lastName}`;
    }
  }

  const student1 = new Student({
    firstName: "ahmad",
    lastName: "rajabi",
    score: 15.76,
    nashnalCode: "2080432123",
    level: 3,
  });

  console.log(
    "Student1 Message : ",
    student1.fullName,
    student1.getMeFullNameWithProtectedRol()
  );

  // -----------------------------------------------------------

  const student2 = new Student({
    firstName: "sara",
    lastName: "ahmadi",
    score: 18.76,
    nashnalCode: "2096543212",
    level: 2,
  });

  console.log(
    "Student2 Message : ",
    student2.fullName,

    student2.getMeFullNameWithProtectedRol()
  );
})();
