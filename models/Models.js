export class Goal {
  constructor(id, title, tasks, date) {
    this.id = id;
    this.title = title;
    this.tasks = tasks;
    this.date = date;
  }
}

export class Task {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.checked = false;
  }
}
