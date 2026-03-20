import { useState, useEffect } from 'react'
import './index.css'
import axios from 'axios'



function App() {


  const [todos, setTodos] = useState([])
  const [todoInput, setTodoInput] = useState('')

  const handleAddTodo = (e) => {
    e.preventDefault()
    const newTodo = todoInput.trim()
    if (newTodo) {
      axios.post('/api/tasks', { title: newTodo })
       .then(response => {
         setTodos([...todos, response.data])
         setTodoInput('')
       })
       .catch(error => {
         console.error('Error adding todo:', error)
       })
    }
  }

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get('/api/tasks')
        console.log(response.data)
        setTodos(Array.isArray(response.data) ? response.data : response.data.tasks)
      } catch (error) {
        console.error('Error fetching todos:', error)
      }
    }

    fetchTodos()
  }, [])

  return (
    <>
      <div className="flex flex-row items-center min-h-screen bg-black justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md min-h-[200px]">
          <h1 className="text-2xl font-bold underline">Todo Items</h1>
          <form>
            <div className="mb-4">
              <label htmlFor="todo" className="block text-sm font-medium text-gray-700 pt-3">
                New Task
              </label>
              <input

                type="text"
                id="todo"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button
              type="submit"
              onClick={handleAddTodo}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-400 hover:bg-black cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Add Todo
            </button>
          </form>
          <ul>
            {todos?.map((todo) => (
              <li key={todo._id} className="mt-4 p-4 bg-gray-100 rounded-md">
                {todo.title}
              </li>
            ))}
          </ul>

        </div>
      </div>
    </>
  )
}

export default App
