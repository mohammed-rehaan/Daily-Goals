export class Goal {
  constructor(id, title, tasks) {
    this.id = id;
    this.title = title;
    this.tasks = tasks;
  }
}

export class Task {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.checked = false;
  }
}
