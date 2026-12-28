const form = document.querySelector('.task-manager-form')
const taskInput = document.querySelector('.task-manager-form__input')
const taskList = document.querySelector('.task-list')
const taskListEmpty = document.querySelector('.task-list-empty')
const modal = document.querySelector('.task-edit-modal')
const editModalInput = document.querySelector('#edit-modal-input')

const taskFilters = document.querySelector('.task-filters')
taskFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('task-filters__button--all')) {
        currentFilter = 'all'
    } else if (e.target.classList.contains('task-filters__button--completed')) {
        currentFilter = 'completed'
    } else if (e.target.classList.contains('task-filters__button--active')) {
        currentFilter = 'active'
    }
    renderTasks()
})

let currentFilter = 'all'

let editingTaskId = null

const tasks = JSON.parse(localStorage.getItem('tasks')) || []

const cancelBtn = document.querySelector('#cancelButton')
cancelBtn.addEventListener('click', () => {
    modal.close()
    editingTaskId = null
})

const taskEditModalForm = document.querySelector('.task-edit-modal__form')
taskEditModalForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const newTitle = editModalInput.value.trim()
    const result = tasks.find((item) => item.id === editingTaskId)
    if(newTitle !== "") {
        result.title = newTitle
    }
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks()
    modal.close()
    editingTaskId = null
})

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const taskInputValue = taskInput.value.trim()
    if(taskInputValue) {
        const newTask = {
            id: Date.now(),
            title: taskInputValue,
            completed: false
        }
        tasks.push(newTask)
        localStorage.setItem('tasks', JSON.stringify(tasks))
        renderTasks()
        form.reset()
    }
})

const deleteTask = (id) => {
    const newTasks = tasks.filter((task) => task.id !== id)
    tasks.splice(0, tasks.length, ...newTasks)
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks()
}

const renderTasks = () => {
    const result = tasks.reduce((acc, task) => {
        acc.all += 1
        if (task.completed) {
            acc.completed += 1
        } else {
            acc.active += 1
        }
        return acc
    }, {all: 0, completed: 0, active: 0})
    
    const taskStatsNumberAll = document.querySelector('.task-stats__number--all')
    taskStatsNumberAll.textContent = result.all
    const taskStatsNumberCompleted = document.querySelector('.task-stats__number--completed')
    taskStatsNumberCompleted.textContent = result.completed
    const taskStatsNumberActive = document.querySelector('.task-stats__number--active')
    taskStatsNumberActive.textContent = result.active

    const filteredTasks = tasks.filter((task) => {
        if (currentFilter === 'all') {
            return true
        } else if(currentFilter === 'completed') {
            return task.completed
        } else if(currentFilter === 'active') {
            return !task.completed
        }
    })

    taskListEmpty.style.display = filteredTasks.length > 0 ? "none" : "block"
    taskList.innerHTML = ""

    filteredTasks.forEach((task) => {
        const taskListItem = document.createElement('li')
        taskListItem.classList.add('task-list-item')

        const taskListCheckbox = document.createElement('input')
        taskListCheckbox.type = 'checkbox'
        taskListCheckbox.classList.add('task-list-item__checkbox')
        taskListCheckbox.checked = task.completed
        taskListCheckbox.addEventListener('change', () => {
            task.completed = taskListCheckbox.checked
            localStorage.setItem('tasks', JSON.stringify(tasks))
            renderTasks()
        })

        const taskListTitle = document.createElement('span')
        taskListTitle.classList.add('task-list-item__title')
        taskListTitle.textContent = task.title
        taskListTitle.classList.toggle('task-list-item__title--status', task.completed)

        const taskListActions = document.createElement('div')
        taskListActions.classList.add('task-list-item__actions')

        const taskListButtonEdit = document.createElement('button')
        taskListButtonEdit.classList.add('button', 'task-list-item__button', 'task-list-item__button--edit')
        taskListButtonEdit.textContent = "Edit"
        taskListButtonEdit.addEventListener('click', () => {
            const result = tasks.find((item) => task.id === item.id)
            editModalInput.value = result.title
            editingTaskId = result.id
            modal.showModal()
        })

        const taskListButtonDelete = document.createElement('button')
        taskListButtonDelete.classList.add('button', 'task-list-item__button', 'task-list-item__button--delete')
        taskListButtonDelete.textContent = "Delete"
        taskListButtonDelete.addEventListener('click', () => deleteTask(task.id))
        
        taskList.append(taskListItem)
        taskListItem.append(taskListCheckbox, taskListTitle, taskListActions)
        taskListActions.append(taskListButtonEdit, taskListButtonDelete)
    })
}

renderTasks()