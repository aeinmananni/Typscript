(() => {
  class ProjectState {
    private listeners: any[] = [];
    private projects: any[] = [];
    private static instance: ProjectState;

    private constructor() {}

    static getInstance() {
      if (this.instance) {
        return this.instance;
      }
      this.instance = new ProjectState();
      return this.instance;
    }

    addListener(listenerFn: Function) {
      this.listeners.push(listenerFn);
    }
    addProject(title: string, description: string, numberOfPepole: number) {
      const newProject = {
        id: Math.random().toString(),
        title,
        description,
        numberOfPepole,
      };

      this.projects.push(newProject);
      for (const listenerFn of this.listeners) {
        listenerFn(this.projects.slice());
      }
    }
  }

  const projectState = ProjectState.getInstance();

  interface Validatable {
    value: string | number;
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
  }

  const validate = (validatableInput: Validatable) => {
    let isValid: boolean = true;
    if (validatableInput.required) {
      isValid = isValid && String(validatableInput.value).trim().length !== 0;
    } else if (
      validatableInput.minLength != null &&
      typeof validatableInput.value === "string"
    ) {
      isValid =
        isValid && validatableInput.value.length >= validatableInput.minLength;
    } else if (
      validatableInput.maxLength != null &&
      typeof validatableInput.value === "string"
    ) {
      isValid =
        isValid && validatableInput.value.length <= validatableInput.maxLength;
    } else if (
      validatableInput.min != null &&
      typeof validatableInput.value === "number"
    ) {
      isValid = isValid && validatableInput.value >= validatableInput.min;
    } else if (
      validatableInput.max != null &&
      typeof validatableInput.value === "number"
    ) {
      isValid = isValid && validatableInput.value <= validatableInput.max;
    }

    return isValid;
  };

  class ProjectList {
    public templateElement: HTMLTemplateElement;
    public hostElement: HTMLDivElement;
    public element: HTMLElement;
    public assingedProjects: any[] = [];
    constructor(private type: "active" | "finished") {
      this.templateElement = document.getElementById(
        "project-list"
      ) as HTMLTemplateElement;
      this.hostElement = document.getElementById("app") as HTMLDivElement;

      const importedNode: DocumentFragment = document.importNode(
        this.templateElement.content,
        true
      );

      this.element = importedNode.firstElementChild as HTMLElement;
      this.element.id = `${this.type}-projects`;

      projectState.addListener((projects: any[]) => {
        this.assingedProjects = projects;
        this.renderProjects();
      });

      this.attach();
      this.renderContent();
    }

    private renderProjects() {
      const listEl = document.getElementById(
        `${this.type}-project-list`
      ) as HTMLUListElement;
      for (const priItem of this.assingedProjects) {
        const listItem = document.createElement("li");
        listItem.textContent = priItem.title;
        listEl?.appendChild(listItem);
      }
    }

    private renderContent() {
      const listId = `${this.type}-project-list`;
      this.element.querySelector("h2")!.id = listId;
      this.element.querySelector("h2")!.textContent =
        this.type.toLocaleUpperCase() + " PROJECTS";
    }

    private attach() {
      this.hostElement?.insertAdjacentElement?.("afterend", this.element);
    }
  }

  class ProjectInput {
    public templateElement: HTMLTemplateElement;
    public hostElement: HTMLDivElement;
    public element: HTMLFormElement;
    public titleInputElement: HTMLInputElement;
    public descriptionInputElement: HTMLTextAreaElement;
    public pepoleInputElement: HTMLInputElement;

    constructor() {
      this.templateElement = document.getElementById(
        "project-input"
      ) as HTMLTemplateElement;
      this.hostElement = document.getElementById("app") as HTMLDivElement;

      const importedNode: DocumentFragment = document.importNode(
        this.templateElement.content,
        true
      );

      this.element = importedNode.firstElementChild as HTMLFormElement;
      this.element.id = "user-input";

      //   ------------------------------------------------------------------

      this.titleInputElement = this.element.querySelector(
        "#title"
      ) as HTMLInputElement;
      this.descriptionInputElement = this.element.querySelector(
        "#description"
      ) as HTMLTextAreaElement;
      this.pepoleInputElement = this.element.querySelector(
        "#pepole"
      ) as HTMLInputElement;

      this.configure();
      this.attach();
    }

    private getUserInput(): [string, string, number] | void {
      const enterTitle = this.titleInputElement?.value;
      const enterDescription = this.descriptionInputElement?.value;
      const enterPepole = this.pepoleInputElement?.value;

      if (
        !validate({ value: enterTitle, required: true, minLength: 5 }) &&
        !validate({ value: enterDescription, required: true, minLength: 5 }) &&
        !validate({ value: enterPepole, required: true, minLength: 5 })
      ) {
        alert("Invalid Input , Plaese Try Again!");
      }
      return [enterTitle, enterDescription, +enterPepole];
    }

    private clearInput() {
      this.titleInputElement.value = "";
      this.descriptionInputElement.value = "";
      this.pepoleInputElement.value = "";
    }

    private submitHandler(event: Event) {
      event.preventDefault();

      const userInput = this.getUserInput();
      if (Array.isArray(userInput)) {
        const [title, description, pepole] = userInput;
        projectState.addProject(title, description, pepole);
        this.clearInput();
        console.log(title, description, pepole);
      }
    }

    private configure() {
      this.element.addEventListener("submit", (e) => {
        this.submitHandler(e);
      });
    }
    private attach() {
      this.hostElement?.insertAdjacentElement?.("afterbegin", this.element);
    }
  }

  const prjInput = new ProjectInput();
  const avtiveProjectList = new ProjectList("active");
  const finishedProjectList = new ProjectList("finished");
})();
