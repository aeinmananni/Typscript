"use strict";
(() => {
    let names1 = ["ali", "reza"];
    // or
    let names = ["ali", "reza"];
    const Person = {
        firstName: "ali",
        lastName: "haghani",
        age: 43,
    };
    // --------------------------------------------------
    const Merag = (a, b) => {
        return [a, b];
    };
    const numbers = Merag(12, 54);
    const firstNames = Merag("ali", "reza");
    console.log("Numbers : ", numbers);
    console.log("firstNames : ", firstNames);
    // -----------------------------------------------------
    const MergeInfo = (a, b) => {
        return [a, b];
    };
    const Personel = MergeInfo(1, "Farzad");
    console.log("Personel : ", Personel);
    const MergObject = (a, b) => {
        return [a, b];
    };
    const Obj = MergObject({
        id: 1,
        firstName: "ali",
        lastName: "najafi",
        age: 12,
        userName: "user1",
        password: "1234",
    }, {
        id: 2,
        firstName: "reza",
        lastName: "ahamdi",
        age: 32,
        userName: "user2",
        password: "123456",
    });
    console.log("Persons : ", Obj);
    // ------------------------------------------------------------
    const NewMergObject = (a, b) => {
        return Object.assign(Object.assign({}, a), b);
    };
    const newMergwObject = NewMergObject({ userName: "user1" }, { password: "12345" });
    console.log(newMergwObject);
    // -------------------------------------------------------------------
    class User {
        constructor(id) {
            this.id = id;
        }
    }
    const user1 = new User("1");
    console.log("Create User Class : ", user1.id);
    //---------------------------------------------------------------------
})();
