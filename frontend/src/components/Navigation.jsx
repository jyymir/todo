import React from 'react'

const Navigation = () => {
  return (
    <div>
      <header>
        <nav className="bg-gray-800 p-4">
          <div className="container mx-auto flex items-center justify-between">
            <div className="text-white text-lg font-bold">Todo App</div>
            <div>
              <a href="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Login
              </a>
              <a href="/signup" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Sign Up
              </a>
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default Navigation