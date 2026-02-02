"use strict";
(() => {
    class User {
        constructor(value) {
            this.hobbies = [];
            this.id = value.id;
            this.firstName = value.firstName;
            this.lastName = value.lastName;
            this.hobbies = value.hobbies;
        }
        fullName() {
            return `(${this.id}) my name is ${this.firstName}-${this.lastName}`;
        }
    }
    const user1 = new User({
        id: 1,
        firstName: "Ali",
        lastName: "abdillahi",
        hobbies: ["Hobbies1", "Hobbies2", "Hobbise3"],
    });
    console.log("Messagin user1 : ", user1.fullName());
    const user2 = new User({
        id: 2,
        firstName: "Sara",
        lastName: "Ahmadi",
        hobbies: ["Hobbies1", "Hobbies2", "Hobbise3"],
    });
    console.log("Messagin user2: ", user2.fullName());
})();
