import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";
import { Task } from "../models/Task";

/**
 * Команда видалення задачі.
 * Перед видаленням зберігає видалену задачу, щоб undo міг її відновити.
 */
export class RemoveTaskCommand extends AbstractCommand {
  private removedTask: Task | undefined;

  constructor(private taskList: TaskList, private taskId: string) {
    super();
  }

  execute(): void {
    // removeTask повертає видалену задачу — зберігаємо її копію для відновлення.
    this.removedTask = this.taskList.removeTask(this.taskId);
  }

  undo(): void {
    if (this.removedTask) {
      this.taskList.addTask(this.removedTask);
    }
  }
}
