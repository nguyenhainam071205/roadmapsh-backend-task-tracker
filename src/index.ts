#!/usr/bin/env node

import path from "path";
import {ITaskRepository} from "./Repository/ITaskRepository";
import {TaskRepository} from "./Repository/task.repository";
import {TaskView} from "./View/task.view";
import {TaskService} from "./Service/task.service";
import {TaskController} from "./Controller/task.controller";

const dataFilePath = path.join(process.cwd(), "task.json");


const taskRepository: ITaskRepository = new TaskRepository(dataFilePath);
const taskService: TaskService = new TaskService(taskRepository);
const taskView: TaskView = new TaskView();
const taskController: TaskController = new TaskController(taskView, taskService);

taskController.handle(process.argv.slice(2));
