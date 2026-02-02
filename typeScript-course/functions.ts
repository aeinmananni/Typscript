(() => {
  const add = (a: number, b: number): number => {
    return a * b;
  };

  const RESULT_ADD_FUNCTION = add(13, 65);
  console.log("RESULT ADD FUNCTION : ", RESULT_ADD_FUNCTION);

  console.log("-------------------------------------");

  const RASING_ERROR = (errorMessage: string): never => {
    console.log(errorMessage);
    throw new Error(errorMessage);
  };

  console.log("------------------------------");

  const PERFORM_JOB = <T>(cb: () => T): T => {
    return cb();
  };

  const RESULT_FUNC = () => {
    return "This is My Message!";
  };

  const result_job = PERFORM_JOB(RESULT_FUNC);

  console.log("RESULT_FUNC", result_job);
})();
