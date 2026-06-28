import {ITaskRepository} from "./ITaskRepository";
import * as fs from "node:fs";
import {Task, TaskStatus} from "../Model/task.model";

type RawTask = {
  id: number;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export class TaskRepository implements ITaskRepository {
  private readonly dataFilePath: string;

  constructor(dataFilePath: string) {
    this.dataFilePath = dataFilePath
    this.ensureFileExists(this.dataFilePath);
  }

  public getAll(): Task[] {
    this.ensureFileExists(this.dataFilePath);
    const fileContent = fs.readFileSync(this.dataFilePath, 'utf8').trim();
    if(fileContent.length === 0) return [];
    const rawTaskList: unknown = JSON.parse(fileContent);
    if(!Array.isArray(rawTaskList)) {
      throw new Error("Task data file must contain an array");
    }

    const taskList = rawTaskList.map((task: unknown) => this.mapRawTaskToTask(task));
    return taskList;
  }

  public saveAll(tasks: Task[]) {
    const jsonData = JSON.stringify(tasks);
    fs.writeFileSync(this.dataFilePath, jsonData + '\n', 'utf8');
  }

  public getNextID(): number {
    const taskList = this.getAll();
    if(taskList.length === 0) return 1;

    const maxID = Math.max(...taskList.map(task => task.id));
    return maxID + 1;
  }

  private ensureFileExists(dataFilePath: string) {
    if(!fs.existsSync(this.dataFilePath)) {
      fs.writeFileSync(this.dataFilePath, '[]\n', 'utf8');
    }
  }

  public mapRawTaskToTask(data: unknown): Task {
    if(!this.isRawTask(data)) {
      throw new Error("Invalid task data");
    }

    return new Task(
      data.id,
      data.description,
      data.status,
      data.createdAt,
      data.updatedAt
    );
  }

  private isRawTask(data: unknown): data is RawTask {
    if(typeof data !== "object" || data === null) return false;

    const task = data as Record<string, unknown>;

    return (
      typeof task.id === "number" &&
      typeof task.description === "string" &&
      Object.values(TaskStatus).includes(task.status as TaskStatus) &&
      typeof task.createdAt === "string" &&
      typeof task.updatedAt === "string"
    );
  }
}
