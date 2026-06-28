# Task Tracker CLI

A simple command-line task tracker built with TypeScript and Node.js.

The app lets you add, update, delete, mark, and list tasks from the terminal. Task data is stored locally in `task.json`.

Project idea from Roadmap.sh: https://roadmap.sh/projects/task-tracker

## Requirements

- Node.js
- pnpm

## Install

Install project dependencies:

```bash
pnpm install
```

## Build

Compile TypeScript files into the `dist` folder:

```bash
pnpm run build
```

## Run

Run the compiled CLI:

```bash
pnpm run task-cli
```

You can also pass commands directly:

```bash
pnpm run task-cli add "Buy groceries"
pnpm run task-cli update 1 "Buy groceries and cook dinner"
pnpm run task-cli list
```

## CLI Commands

```bash
task-cli add "Task description"
task-cli update <id> "New task description"
task-cli delete <id>
task-cli mark-in-progress <id>
task-cli mark-done <id>
task-cli list
task-cli list todo
task-cli list in-progress
task-cli list done
```

## Examples

Add a task:

```bash
pnpm run task-cli add "Buy groceries"
```

Update a task:

```bash
pnpm run task-cli update 1 "Buy groceries and cook dinner"
```

List all tasks:

```bash
pnpm run task-cli list
```

List completed tasks:

```bash
pnpm run task-cli list done
```

## Project Structure

```text
src/
  Controller/   Handles CLI commands
  Model/        Defines task data models
  Repository/   Reads and writes task data
  Service/      Contains task business logic
  View/         Displays CLI output
```

## Data Storage

Tasks are saved in `task.json` at the project root. This file is local runtime data and is ignored by Git.
