(() => {
  console.log("Discriminated-Unions");

  type Type = "FILE" | "DB";

  type FileSource = { type: Type; path: string };
  type DBSource = { type: Type; connectionUrl: string };

  type Source = FileSource | DBSource;

  const loadData = (source: Source) => {
    if (source.type === "FILE" && "path" in source) {
      return source.path;
    } else if (typeof source === "object" && "connectionUrl" in source) {
      return source.connectionUrl;
    } else {
      return false;
    }
  };

  const result = loadData({ type: "FILE", path: "upload/images/gallary" });
  console.log("Path Result : ", result);
})();
