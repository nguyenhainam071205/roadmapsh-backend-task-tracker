import {Task} from "../Model/task.model";

export interface ITaskRepository {
  getAll(): Task[];
  saveAll(tasks: Task[]): void
  getNextID(): number;
}