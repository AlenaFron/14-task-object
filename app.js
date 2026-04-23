const ToDoList = {
  tasks: [],

  // Добавить задачу
  add(title, priority) {
    const id = this.tasks.length ? this.tasks[this.tasks.length - 1].id + 1 : 1;
    this.tasks.push({ title, id, priority });
  },

  // Удалить задачу по id
  remove(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  },

  // Обновить имя или приоритет по id
  update(id, updates) {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      if (updates.title) task.title = updates.title;
      if (updates.priority) task.priority = updates.priority;
    }
  },

  // Отсортировать по приоритету (по возрастанию)
  sortByPriority() {
    this.tasks.sort((a, b) => a.priority - b.priority);
  }
};

// Пример использования:
ToDoList.add('Помыть посуду', 2);
ToDoList.add('Купить продукты', 1);
ToDoList.update(1, { title: 'Помыть гору посуды', priority: 3 });
ToDoList.sortByPriority();

console.log(ToDoList.tasks);