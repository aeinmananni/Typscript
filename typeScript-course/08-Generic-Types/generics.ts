(() => {
  let names1: string[] = ["ali", "reza"];
  // or
  let names: Array<string> = ["ali", "reza"];

  // -----------------------------------------------

  type DataStore<T> = {
    [key: string]: T;
  };

  const Person: DataStore<string | number> = {
    firstName: "ali",
    lastName: "haghani",
    age: 43,
  };

  // --------------------------------------------------

  const Merag = <T>(a: T, b: T): T[] => {
    return [a, b];
  };

  const numbers = Merag<number>(12, 54);
  const firstNames = Merag<string>("ali", "reza");
  console.log("Numbers : ", numbers);
  console.log("firstNames : ", firstNames);
  // -----------------------------------------------------

  const MergeInfo = <T, U>(a: T, b: U): (T | U)[] => {
    return [a, b];
  };

  const Personel = MergeInfo<number, string>(1, "Farzad");

  console.log("Personel : ", Personel);

  //---------------------------------------------------------

  type PersonType = {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    userName: string;
    password: string;
  };

  const MergObject = <T extends PersonType>(a: T, b: T): T[] => {
    return [a, b];
  };

  const Obj = MergObject<PersonType>(
    {
      id: 1,
      firstName: "ali",
      lastName: "najafi",
      age: 12,
      userName: "user1",
      password: "1234",
    },
    {
      id: 2,
      firstName: "reza",
      lastName: "ahamdi",
      age: 32,
      userName: "user2",
      password: "123456",
    }
  );

  console.log("Persons : ", Obj);

  // ------------------------------------------------------------

  const NewMergObject = <T extends object, U extends object>(
    a: T,
    b: U
  ): T & U => {
    return { ...a, ...b };
  };

  const newMergwObject = NewMergObject(
    { userName: "user1" },
    { password: "12345" }
  );
  console.log(newMergwObject);
  // -------------------------------------------------------------------

  class User<T> {
    constructor(public id: T) {}
  }
  const user1 = new User<string>("1");

  console.log("Create User Class : ", user1.id);
  //---------------------------------------------------------------------
})();
