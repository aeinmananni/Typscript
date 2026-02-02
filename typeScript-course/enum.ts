(() => {
  enum Rols {
    ADMIN = "admin",
    USER = "user",
    GUEST = "Guest",
  }

  let USERS_ROLS: Rols = Rols["ADMIN"];

  console.log("User_rols  : ", USERS_ROLS);
})();
