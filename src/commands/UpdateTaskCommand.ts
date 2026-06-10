import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";
import { Task } from "../models/Task";

/**
 * Команда оновлення полів задачі.
 * Перед оновленням зберігає знімок старого стану задачі,
 * щоб undo міг повернути попередні значення полів.
 */
export class UpdateTaskCommand extends AbstractCommand {
  private oldTask: Task | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {
    // Знімок поточного стану ДО оновлення (копія, щоб не залежати від подальших змін).
    const current = this.taskList.getAllTasks().find((t) => t.id === this.taskId);
    this.oldTask = current ? { ...current } : undefined;

    this.taskList.updateTask(this.taskId, this.updates);
  }

  undo(): void {
    if (this.oldTask) {
      // Повне відновлення знімка. addTask робить map.set(id, task) — замінює об'єкт
      // на місці (зберігає порядок) і повертає рівно старий стан, прибираючи поля,
      // які оновлення могло додати. updateTask тут не підходить: він робить merge
      // ({...task, ...updates}) і не здатен видалити нові опційні поля (dueDate, tags…).
      this.taskList.addTask(this.oldTask);
    }
  }
}
