import type { CreateTaskDTO, UpdateTaskDTO } from '../types/crudApi'
import type { Task } from '../types/task'

const BASE_URL = 'https://gersonzz.xyz/test-crud'

export const getTasksApi = async (): Promise<Task[]> => {
  const response = await fetch(`${BASE_URL}/tasks`)

  const data: unknown = await response.json()
  return data as Task[]
}

export const createTaskApi = async (payload: CreateTaskDTO): Promise<Task> => {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const data: unknown = await response.json()
  return data as Task
}

export const updateTaskApi = async (taskId: number, payload: UpdateTaskDTO): Promise<Task> => {
  const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const data: unknown = await response.json()
  return data as Task
}

export const deleteTaskApi = async (taskId: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
    method: 'DELETE',
  })
}
