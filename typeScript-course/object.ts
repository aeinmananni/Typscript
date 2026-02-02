import type { HumanType } from "./models";
(() => {
  const HUMAN: HumanType = {
    id: 1,
    firstName: "John",
    lastName: "rajabi",
    hobbise: ["Sports", "Watch Movies"],
    rols: { id: 1, description: "Thsi is a Test" },
  };

  console.log("Human Type : ", HUMAN);

  console.log("-------------------Record----------------------");

  let DATA: Record<keyof HumanType, string> = {
    id: "کد یونیک",
    firstName: "نام",
    lastName: "نام خانوادگی",
    hobbise: "سرگرمی",
    rols: "نقش",
  };

  console.log("Record Object : ", DATA);
})();
