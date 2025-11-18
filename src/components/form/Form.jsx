import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../../UserSlice'

const Form = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const users = useSelector(state => state.users)
  const dispatch = useDispatch()

  const handleSubmit = (event) => {
    event.preventDefault()

    const lastId = users.length > 0 ? users[users.length - 1].id : 0

    dispatch(addUser({
      id: lastId + 1,
      name,
      email 
    }))

    setName("")
    setEmail("")
  }

  return (
    <div className="flex w-full h-screen justify-center items-center bg-gray-900 text-white px-4">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-semibold mb-4 text-center">Add New User</h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="name">
              Name:
            </label>
            <input
              id="name"
              type="text"
              value={name}
              placeholder="Enter name"
              onChange={e => setName(e.target.value)}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="email">
              Email:
            </label>
            <input
              id="email"
              type="email"
              value={email}
              placeholder="Enter email"
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-medium transition">
            Submit
          </button>

        </form>
      </div>
    </div>
  )
}

export default Form
