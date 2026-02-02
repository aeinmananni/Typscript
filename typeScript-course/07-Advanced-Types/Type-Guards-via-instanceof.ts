(() => {
  class User {
    constructor(public name: string) {}

    login(): string {
      return "login";
    }
  }
  class Admin {
    constructor(public permissions: string[]) {}

    scan(): string {
      return "Scanning...";
    }
  }

  const user = new User("Ali");
  const admin = new Admin(["ban", "restore"]);

  type Entity = User | Admin;

  function init(entity: Entity): string | Boolean {
    if (entity instanceof User) {
      return entity.login();
    } else if (entity instanceof Admin) {
      return entity.scan();
    } else {
      return false;
    }
  }

  const RESULT_USER = init(user);
  console.log(RESULT_USER);

  const RESULT_ADMIN = init(admin);
  console.log(RESULT_ADMIN);
})();
