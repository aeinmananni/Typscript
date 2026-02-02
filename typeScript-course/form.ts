(() => {
  const inputEl = document.getElementById("user_name") as HTMLInputElement;
  const formEl = document.getElementById("form") as HTMLFormElement;

  formEl.addEventListener("submit", (e: SubmitEvent) => {
    e.preventDefault();
    console.log(inputEl.value);
  });
})();
