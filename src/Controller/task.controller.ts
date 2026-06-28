import {TaskView} from "../View/task.view";
import {TaskService} from "../Service/task.service";
import {TaskStatus} from "../Model/task.model";

export class TaskController {
  private readonly taskView: TaskView;
  private readonly taskService: TaskService;

  constructor(taskView: TaskView, taskService: TaskService) {
    this.taskView = taskView;
    this.taskService = taskService;
  }

  public handle(args: string[]): void {
    try {
      const [command, ...params] = args;

      switch (command) {
        case "add":
          this.handleAdd(params);
          break;
        case "update":
          this.handleUpdate(params);
          break;
        case "delete":
          this.handleDelete(params);
          break;
        case "mark-in-progress":
          this.handleMarkInProgress(params);
          break;
        case "mark-done":
          this.handleMarkDone(params);
          break;
        case "list":
          this.handleList(params);
          break;
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error occurred.";

        this.taskView.showError(message);
    }
  }

  public handleAdd(params: string[]) {
    if (params.length === 0) {
      throw new Error('Usage: task-cli add "Task description"');
    }

    const description = params.join(' ');
    const task = this.taskService.addTask(description);

    this.taskView.showTaskAdded(task);
  }

  public handleUpdate(params: string[]) {
    if(params.length === 0) {
      throw new Error("There is no task to update (Nam)");
    }

    const taskID = parseInt(params[0]);
    const description = params[1];

    const updateTask = this.taskService.updateTask(taskID, description);
    this.taskView.showTaskUpdated(updateTask);
  }

  public handleDelete(params: string[]) {
    const taskID = parseInt(params[0]);
    const deletedTask = this.taskService.deleteTask(taskID);
    this.taskView.showTaskDeleted(deletedTask);
  }

  public handleMarkInProgress(params: string[]) {
    const taskID = parseInt(params[0]);
    const updatedTask = this.taskService.markTaskAsInProgress(taskID);
    this.taskView.showTaskMarkedInProgress(updatedTask);
  }

  public handleMarkDone(params: string[]) {
    const taskID = parseInt(params[0]);
    const updatedTask = this.taskService.markTaskAsDone(taskID);
    this.taskView.showTaskMarkedDone(updatedTask);
  }

  public handleList(params: string[]) {
    const status = params[0];
    const taskList = this.taskService.getList(status);
    this.taskView.showTasks(taskList);
  }

  public handleListByStatus(params: string[]) {
    const status = params[0];

  }
}
