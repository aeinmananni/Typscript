(() => {
  type FileDataType = {
    path: string;
    content: string;
  };

  type StatusType = {
    isOpen: boolean;
    errorMessage?: string;
  };

  type DatabaseDataType = {
    conecctionUrl: string;
    cerentails: string;
  };

  type AccessFileDataTypes = FileDataType & StatusType;
  type AccessDatabaseDataTypes = FileDataType & StatusType;

  // using with interface

  interface FileDataInterface {
    path: string;
    content: string;
  }

  interface StatusInterface {
    isOpen: boolean;
    errorMessage?: string;
  }

  interface DatabaseDataInterface {
    conecctionUrl: string;
    cerentails: string;
  }

  interface AccessFileDataInterface
    extends StatusInterface,
      FileDataInterface {}
  interface AccessDatabaseDataInterface
    extends StatusInterface,
      DatabaseDataInterface {}
})();
