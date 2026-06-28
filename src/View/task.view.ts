import {Task} from "../Model/task.model";

export class TaskView {
  public TaskView() {
    this.showHelp();
  }

  public showTaskAdded(task: Task): void {
    console.log(`Task added successfully (ID: ${task.id})`);
  }

  public showTaskUpdated(task: Task): void {
    console.log(`Task updated successfully (ID: ${task.id})`);
  }

  public showTaskDeleted(task: Task): void {
    console.log(`Task deleted successfully (ID: ${task.id})`);
  }

  public showTaskMarkedInProgress(task: Task): void {
    console.log(`Task marked as in-progress successfully (ID: ${task.id})`);
  }

  public showTaskMarkedDone(task: Task): void {
    console.log(`Task marked as done successfully (ID: ${task.id})`);
  }

  public showTasks(tasks: Task[]): void {
    if (tasks.length === 0) {
      console.log("No tasks found.");
      return;
    }

    console.table(
      tasks.map((task) => ({
        ID: task.id,
        Description: task.description,
        Status: task.status,
        CreatedAt: task.createdAt,
        UpdatedAt: task.updatedAt
      }))
    );
  }

  public showError(message: string): void {
    console.error(`Error: ${message}`);
  }

  public showHelp(): void {
    console.log(`
      Task Tracker CLI
      
      Usage:
        task-cli add "Task description"
        task-cli update <id> "New task description"
        task-cli delete <id>
        task-cli mark-in-progress <id>
        task-cli mark-done <id>
        task-cli list
        task-cli list todo
        task-cli list in-progress
        task-cli list done
      
      Examples:
        task-cli add "Buy groceries"
        task-cli update 1 "Buy groceries and cook dinner"
        task-cli delete 1
        task-cli mark-in-progress 1
        task-cli mark-done 1
        task-cli list
        task-cli list done
    `);
  }
}