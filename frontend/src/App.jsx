import { useState, useEffect } from 'react'
import './index.css'
import axios from 'axios'



function App() {


  const [todos, setTodos] = useState([])
  const [todoInput, setTodoInput] = useState('')
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState(''); 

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

  const handleDeleteTodo = (id) => {
     axios.delete(`/api/tasks/${id}`)
      .then(() => {
        setTodos(todos.filter((todo) => todo._id !== id))
      })
      .catch(error => {
        console.error('Error deleting todo:', error)
      })
  }

  const handleUpdateTodo = (id) => {
    const updatedTitle = editText.trim();
    if (updatedTitle) {
      axios.put(`/api/tasks/${id}`, { title: updatedTitle })
        .then((response) => {
          setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
          setEditingId(null);
          setEditText('');
        })
        .catch((error) => {
          console.error('Error updating todo:', error);
        });
    }}

  const startEditing = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.title);
  };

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
              editingId === todo._id ? (
                  <li key={todo._id} className="mt-4 p-4 bg-gray-100 rounded-md flex justify-between">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div>
                      <button onClick={() => handleUpdateTodo(todo._id)} className="cursor-pointer hover:text-green-600 mr-2">
                        SAVE
                      </button>
                      <button onClick={() => setEditingId(null)} className="cursor-pointer hover:text-red-600">
                        CANCEL
                      </button>
                    </div>
                  </li>
               ) : (
               
              <li key={todo._id} className="mt-4 p-4 bg-gray-100 rounded-md flex justify-between">
                <div>{todo.title}</div>
                <div>
                  <button onClick={() => handleDeleteTodo(todo._id)} className="cursor-pointer hover:text-red-600 mr-2">
                    DEL
                  </button>
                  <button className="cursor-pointer hover:text-blue-600" onClick={() => startEditing(todo)}>
                    EDIT
                  </button>
                </div>
              </li>
            )))}
          </ul>

        </div>
      </div>
    </>
  )
}

export default App
