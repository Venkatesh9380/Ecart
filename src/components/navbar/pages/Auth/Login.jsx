import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import toast from 'react-hot-toast'
import { _Auth } from '../../../../Backend/Bass'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Login = () => {

  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)

  const [state, setState] = useState({
    username: "",
    password: ""
  })

  const handleToggle = () => setShowPassword(!showPassword)

  const handleLogin = (e) => {
    const { value, name } = e.target
    setState({ ...state, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(_Auth, state.username, state.password)
      toast.success("Login successful")
      navigate("/")
    } catch (err) {
      toast.error(err.message)
      setState({ username: "", password: "" })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">

      <div className="bg-white w-[380px] p-8 rounded-2xl shadow-2xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              name="username"
              value={state.username}
              onChange={handleLogin}
              placeholder="Enter your email"
              className="w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>

            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={state.password}
                onChange={handleLogin}
                placeholder="Enter your password"
                className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
              />

              {/* Eye Icon */}
              <span
                onClick={handleToggle}
                className="absolute right-3 top-3 cursor-pointer text-gray-600"
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </span>
            </div>

            <div className="text-right mt-1">
              <a href="#" className="text-xs text-blue-500 hover:underline">
                Forgot password?
              </a>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg font-semibold transition"
          >
            Login
          </button>

          {/* Register */}
          <p className="text-center text-sm mt-2">
            Don’t have an account?
            <Link to="/register" className="text-purple-600 font-semibold ml-1">
              Register
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login;