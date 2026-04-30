import { useEffect, useState, type SubmitEvent } from 'react'
import './App.css'
import type { Task } from './types/task'
import { createTaskApi, deleteTaskApi, getTasksApi, updateTaskApi } from './services/crudApi'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState<string>('')

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')

  useEffect(() => {
    const load = async () => {
      setIsLoading(true)
      setErrorMessage('')

      try {
        const tasks = await getTasksApi()
        setTasks(tasks)
      } catch (error) {
        setErrorMessage('Failed to load tasks')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedTitle = title.trim()
    if (trimmedTitle === '') return

    try {
      const createdTask = await createTaskApi({
        title: trimmedTitle,
      })

      setTasks((prevTasks) => [...prevTasks, createdTask])
      setTitle('')
    } catch (error) {
      setErrorMessage('Failed to create task')
    }
  }

  const toggleTask = async (task: Task): Promise<void> => {
    setErrorMessage('')
    try {
      const updatedTask = await updateTaskApi(task.id, { completed: !task.completed })
      setTasks((prevTasks) => prevTasks.map((prevTask) => (prevTask.id === task.id ? updatedTask : prevTask)))
    } catch (error) {
      setErrorMessage('Failed to update task')
    }
  }

  const renameTask = async (task: Task): Promise<void> => {
    const newTitle = prompt('Enter a new title for the task')
    if (newTitle === null) return

    const trimmedTitle = newTitle.trim()
    if (trimmedTitle === '') return

    setErrorMessage('')
    try {
      const updatedTask = await updateTaskApi(task.id, { title: trimmedTitle })
      setTasks((prevTasks) => prevTasks.map((prevTask) => (prevTask.id === task.id ? updatedTask : prevTask)))
    } catch (error) {
      setErrorMessage('Failed to update task')
    }
  }

  const removeTask = async (taskId: number): Promise<void> => {
    setErrorMessage('')
    try {
      await deleteTaskApi(taskId)
      setTasks((prevTasks) => prevTasks.filter((prevTask) => prevTask.id !== taskId))
    } catch (error) {
      setErrorMessage('Failed to delete task')
    }
  }
  return (
    <div className="app">
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Today</p>
          <h1 className="app__title">Todo List</h1>
          <p className="app__subtitle">Keep your day sharp with tiny wins.</p>
        </div>
        <div className="app__meta">
          <span className="app__count">{tasks.length}</span>
          <span className="app__label">total tasks</span>
        </div>
      </header>

      <div className="app__status">
        {isLoading && <p className="app__status-text">Loading...</p>}
        {errorMessage && <p className="app__status-text app__status-text--error">{errorMessage}</p>}
      </div>

      <form
        className="app__form"
        onSubmit={handleSubmit}
      >
        <input
          className="app__input"
          type="text"
          placeholder="Add a task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="app__button"
          type="submit"
        >
          Add
        </button>
      </form>

      <ul className="app__list">
        {tasks.map((task) => (
          <li
            className={`app__item${task.completed ? ' is-completed' : ''}`}
            key={task.id}
          >
            <span className="app__task-title">{task.title}</span>
            <div className="app__actions">
              <button
                className="app__icon-button"
                type="button"
                onClick={() => toggleTask(task)}
                aria-label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
              >
                {task.completed ? '✅' : '⬜'}
              </button>
              <button
                className="app__icon-button"
                type="button"
                onClick={() => renameTask(task)}
                aria-label="Rename task"
              >
                ✏️
              </button>
              <button
                className="app__icon-button app__icon-button--danger"
                type="button"
                onClick={() => removeTask(task.id)}
                aria-label="Delete task"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
