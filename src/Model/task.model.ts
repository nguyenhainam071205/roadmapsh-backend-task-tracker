export enum TaskStatus {
  TODO = "todo",
  IN_PROGRESS = "in-progress",
  DONE = "done"
}

export class Task {
  private _id: number;
  private _description: string;
  private _status: TaskStatus;
  private _createdAt: string;
  private _updatedAt: string;

  constructor(id: number, description: string);
  constructor(id: number, description: string, status: TaskStatus, createdAt: string, updatedAt: string);
  constructor(
    id: number,
    description: string,
    status: TaskStatus = TaskStatus.TODO,
    createdAt?: string,
    updatedAt?: string
  ) {
    const now = new Date().toISOString();

    this._id = id;
    this._description = description;
    this._status = status;
    this._createdAt = createdAt ?? now;
    this._updatedAt = updatedAt ?? now;
  }

  public get id(): number {
    return this._id;
  }

  public set id(id: number) {
    this._id = id;
  }

  public get description(): string {
    return this._description;
  }

  public set description(description: string) {
    this._description = description;
  }

  public get status(): TaskStatus {
    return this._status;
  }

  public set status(status: TaskStatus) {
    this._status = status;
  }

  public get createdAt(): string {
    return this._createdAt;
  }

  public set createdAt(createdAt: string) {
    this._createdAt = createdAt;
  }

  public get updatedAt(): string {
    return this._updatedAt;
  }

  public set updatedAt(updatedAt: string) {
    this._updatedAt = updatedAt;
  }

  public toJSON() {
    return {
      id: this.id,
      description: this.description,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
