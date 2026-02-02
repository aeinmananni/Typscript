"use strict";
(() => {
    class ProjectState {
        constructor() {
            this.listeners = [];
            this.projects = [];
        }
        static getInstance() {
            if (this.instance) {
                return this.instance;
            }
            this.instance = new ProjectState();
            return this.instance;
        }
        addListener(listenerFn) {
            this.listeners.push(listenerFn);
        }
        addProject(title, description, numberOfPepole) {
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
    const validate = (validatableInput) => {
        let isValid = true;
        if (validatableInput.required) {
            isValid = isValid && String(validatableInput.value).trim().length !== 0;
        }
        else if (validatableInput.minLength != null &&
            typeof validatableInput.value === "string") {
            isValid =
                isValid && validatableInput.value.length >= validatableInput.minLength;
        }
        else if (validatableInput.maxLength != null &&
            typeof validatableInput.value === "string") {
            isValid =
                isValid && validatableInput.value.length <= validatableInput.maxLength;
        }
        else if (validatableInput.min != null &&
            typeof validatableInput.value === "number") {
            isValid = isValid && validatableInput.value >= validatableInput.min;
        }
        else if (validatableInput.max != null &&
            typeof validatableInput.value === "number") {
            isValid = isValid && validatableInput.value <= validatableInput.max;
        }
        return isValid;
    };
    class ProjectList {
        constructor(type) {
            this.type = type;
            this.assingedProjects = [];
            this.templateElement = document.getElementById("project-list");
            this.hostElement = document.getElementById("app");
            const importedNode = document.importNode(this.templateElement.content, true);
            this.element = importedNode.firstElementChild;
            this.element.id = `${this.type}-projects`;
            projectState.addListener((projects) => {
                this.assingedProjects = projects;
                this.renderProjects();
            });
            this.attach();
            this.renderContent();
        }
        renderProjects() {
            const listEl = document.getElementById(`${this.type}-project-list`);
            for (const priItem of this.assingedProjects) {
                const listItem = document.createElement("li");
                listItem.textContent = priItem.title;
                listEl === null || listEl === void 0 ? void 0 : listEl.appendChild(listItem);
            }
        }
        renderContent() {
            const listId = `${this.type}-project-list`;
            this.element.querySelector("h2").id = listId;
            this.element.querySelector("h2").textContent =
                this.type.toLocaleUpperCase() + " PROJECTS";
        }
        attach() {
            var _a, _b;
            (_b = (_a = this.hostElement) === null || _a === void 0 ? void 0 : _a.insertAdjacentElement) === null || _b === void 0 ? void 0 : _b.call(_a, "afterend", this.element);
        }
    }
    class ProjectInput {
        constructor() {
            this.templateElement = document.getElementById("project-input");
            this.hostElement = document.getElementById("app");
            const importedNode = document.importNode(this.templateElement.content, true);
            this.element = importedNode.firstElementChild;
            this.element.id = "user-input";
            //   ------------------------------------------------------------------
            this.titleInputElement = this.element.querySelector("#title");
            this.descriptionInputElement = this.element.querySelector("#description");
            this.pepoleInputElement = this.element.querySelector("#pepole");
            this.configure();
            this.attach();
        }
        getUserInput() {
            var _a, _b, _c;
            const enterTitle = (_a = this.titleInputElement) === null || _a === void 0 ? void 0 : _a.value;
            const enterDescription = (_b = this.descriptionInputElement) === null || _b === void 0 ? void 0 : _b.value;
            const enterPepole = (_c = this.pepoleInputElement) === null || _c === void 0 ? void 0 : _c.value;
            if (!validate({ value: enterTitle, required: true, minLength: 5 }) &&
                !validate({ value: enterDescription, required: true, minLength: 5 }) &&
                !validate({ value: enterPepole, required: true, minLength: 5 })) {
                alert("Invalid Input , Plaese Try Again!");
            }
            return [enterTitle, enterDescription, +enterPepole];
        }
        clearInput() {
            this.titleInputElement.value = "";
            this.descriptionInputElement.value = "";
            this.pepoleInputElement.value = "";
        }
        submitHandler(event) {
            event.preventDefault();
            const userInput = this.getUserInput();
            if (Array.isArray(userInput)) {
                const [title, description, pepole] = userInput;
                projectState.addProject(title, description, pepole);
                this.clearInput();
                console.log(title, description, pepole);
            }
        }
        configure() {
            this.element.addEventListener("submit", (e) => {
                this.submitHandler(e);
            });
        }
        attach() {
            var _a, _b;
            (_b = (_a = this.hostElement) === null || _a === void 0 ? void 0 : _a.insertAdjacentElement) === null || _b === void 0 ? void 0 : _b.call(_a, "afterbegin", this.element);
        }
    }
    const prjInput = new ProjectInput();
    const avtiveProjectList = new ProjectList("active");
    const finishedProjectList = new ProjectList("finished");
})();
