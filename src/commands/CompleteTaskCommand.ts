import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";
import { Task } from "../models/Task";

/**
 * Команда зміни статусу виконання задачі (completed).
 * Перед зміною зберігає попередній статус, щоб undo міг його повернути.
 */
export class CompleteTaskCommand extends AbstractCommand {
  private previousState: boolean | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private completed: boolean = true
  ) {
    super();
  }

  execute(): void {
    // Зберігаємо попередній статус ДО зміни.
    const current = this.taskList.getAllTasks().find((t) => t.id === this.taskId);
    this.previousState = current?.completed;

    this.taskList.completeTask(this.taskId, this.completed);
  }

  undo(): void {
    if (this.previousState !== undefined) {
      this.taskList.completeTask(this.taskId, this.previousState);
    }
  }
}
