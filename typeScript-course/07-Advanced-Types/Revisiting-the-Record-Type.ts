(() => {
  type Person = {
    id: number;
    firstName: string;
    lastName: string;
    hobbise: string[];
  };

  let store: Record<keyof Person, string | number | string[]> = {
    id: 1,
    firstName: "ali",
    lastName: "Yosefi",
    hobbise: ["Sports", "Cookie", "Read my favorite books"],
  };
})();
