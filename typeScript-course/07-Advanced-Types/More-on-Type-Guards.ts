(() => {
  type FileSource = { path: string };

  const fileSource: FileSource = {
    path: "sss/ssss/sss/sss",
  };

  type DBSource = { connectionUrl: string };
  const dbSource: DBSource = {
    connectionUrl: "some-connection-url",
  };

  type Source = FileSource | DBSource;

  const loadData = (source: Source): string | boolean => {
    if (typeof source === "object" && "path" in source) {
      return source.path;
    } else if (typeof source === "object" && "connectionUrl" in source) {
      return source.connectionUrl;
    } else {
      return false;
    }
  };

  const result = loadData({ path: "upload/images/gallary" });
  console.log("Path Result : ", result);
})();
