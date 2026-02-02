type DataStore<T extends string | number | symbol, K> = {
  [key in T]: K;
};

type Person = {
  id: number;
  firstName: string;
  lastName: string;
  hobbise: string[];
};

let store: DataStore<keyof Person, string | number | string[]> = {
  id: 1,
  firstName: "ali",
  lastName: "Yosefi",
  hobbise: ["Sports", "Cookie", "Read my favorite books"],
};

const Rols = ["admin", "user", "editor"] as const;

const dataEntries = {
  entry1: 0.51,
  entry2: -1.43,
} satisfies Record<string, number>;

console.log(dataEntries.entry1);
