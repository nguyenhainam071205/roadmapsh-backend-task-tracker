import {Task, TaskStatus} from "../Model/task.model";
import {ITaskRepository} from "../Repository/ITaskRepository";

export class TaskService {
  private readonly taskRepository: ITaskRepository;

  constructor(taskRepository: ITaskRepository) {
    this.taskRepository = taskRepository;
  }

  public addTask(description: string): Task {
    const nextID = this.taskRepository.getNextID();

    const newTask = new Task(nextID, description);

    const taskList = this.taskRepository.getAll();
    taskList.push(newTask);
    this.taskRepository.saveAll(taskList);

    return newTask;
  }

  public updateTask(id: number, description: string): Task {
    const taskList = this.taskRepository.getAll();
    const taskIndex = this.findTaskByID(taskList, id);

    const updatedTask = taskList[taskIndex];
    updatedTask.description = description;
    updatedTask.updatedAt = new Date().toISOString();

    taskList[taskIndex] = updatedTask;

    this.taskRepository.saveAll(taskList);
    return updatedTask;
  }

  public deleteTask(id: number): Task {
    const taskList = this.taskRepository.getAll();
    const taskIndex = taskList.findIndex(task => task.id === id);
    const deletedTask = taskList.splice(taskIndex, 1)[0];
    this.taskRepository.saveAll(taskList);
    return deletedTask;
  }

  public markTaskAsDone(id: number): Task {
    return this.updateTaskStatus(id, TaskStatus.DONE);
  }

  public markTaskAsInProgress(id: number): Task {
    return this.updateTaskStatus(id, TaskStatus.IN_PROGRESS);
  }

  public getList(status?: string): Task[] {
    const taskList = this.taskRepository.getAll();
    if(!status) {
      return taskList;
    }

    if (status === "not-done") {
      return taskList.filter((task) => task.status !== "done");
    }

    const taskListByStatus = taskList.filter(task => task.status.toLowerCase() === status);

    return taskListByStatus;
  }

  private updateTaskStatus(id: number, status: TaskStatus): Task {
    const taskList = this.taskRepository.getAll();
    const taskIndex = taskList.findIndex(task => task.id === id);

    const updatedTask = taskList[taskIndex];
    updatedTask.status = status;

    this.taskRepository.saveAll(taskList);

    return updatedTask;
  }

  private findTaskByID(tasks: Task[], id: number): number {
    const taskIndex = tasks.findIndex(task => task.id === id);

    if(taskIndex === -1) {
      throw new Error(`Task with index ${id} was not found`);
    }

    return taskIndex;
  }
}
