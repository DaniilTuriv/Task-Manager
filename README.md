# Task Manager

A simple task management application built with HTML, SCSS, and vanilla
JavaScript.

## Features

-   Add new tasks
-   Edit task titles
-   Delete tasks
-   Mark tasks as completed or active
-   Filter tasks by **All**, **Completed**, and **Active**
-   View task statistics: total, completed, and active tasks
-   Display an empty state when there are no tasks matching the selected
    filter
-   Save tasks in `localStorage` and restore them after page reload

## Technologies

-   HTML5
-   CSS3
-   SCSS (Sass)
-   JavaScript (vanilla)
-   `localStorage`
-   npm
-   `live-server`
-   `concurrently`

## Getting Started

### Requirements

-   [Node.js](https://nodejs.org/)
-   npm (included with Node.js)

### Installation

1.  Clone the repository:

    ``` bash
    git clone https://github.com/DaniilTuriv/Task-Manager.git
    ```

2.  Open the project directory:

    ``` bash
    cd Task-Manager
    ```

3.  Install the dependencies:

    ``` bash
    npm install
    ```

4.  Start the development environment:

    ``` bash
    npm run dev
    ```

The development command starts the local server and watches the SCSS
files for changes.

## Project Structure

``` text
Task-Manager/
├── index.html
├── package.json
├── scss/
│   ├── _global.scss
│   ├── _mixins.scss
│   ├── _variables.scss
│   ├── media/
│   │   └── _media.scss
│   └── style.scss
└── assets/
    ├── css/
    │   ├── reset.css
    │   └── style.css
    ├── img/
    │   └── icons.svg
    └── js/
        └── main.js
```

## Data Storage

Tasks are stored in the browser's `localStorage` under the `tasks` key.
They remain available after refreshing or reopening the page in the same
browser and origin.

Clearing the browser's site data or local storage will remove the saved
tasks. The application does not use a server or a remote database.

## License

No license has been specified for this project.
