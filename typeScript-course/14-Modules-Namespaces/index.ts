/// <reference path="person.interface.ts"/>

namespace PersonNameSpace {
  interface Students extends Person {
    age: number;
    address: string;
  }

  const student1: Students = {
    id: 1,
    first_name: "ss",
    last_name: "RR",
    address: "Students Address",
    age: 32,
  };

  console.log("STUDENTS : ", student1);
}
