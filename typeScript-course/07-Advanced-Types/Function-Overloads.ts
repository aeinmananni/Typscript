(() => {
  function getLength(val: any[]): number;
  function getLength(val: string): string;
  function getLength(val: string | any[]) {
    if (typeof val === "string") {
      const numberOfWords = val.split(" ").length;
      return `${numberOfWords} words`;
    } else {
      return val.length;
    }
  }

  const NUM_OF_WORDS = getLength("dose this work?");
  const NUM_ITEMS = getLength(["Sports", "Cookies"]);
})();
