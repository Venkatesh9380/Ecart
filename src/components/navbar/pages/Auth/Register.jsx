import React, { useContext, useState } from 'react'
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth'
import { _Auth } from '../../../../Backend/Bass'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { Authcontext } from '../../../../contextapi/Contextapi'

const Register = () => {

  const navigate = useNavigate()
  const data = useContext(Authcontext)

  const [showPassword, setShowPassword] = useState(false)

  const [state, setState] = useState({
    username: "",
    email: "",
    gender: "",
    password: "",
    confirmPassword: ""
  })

  const handleToggle = () => setShowPassword(!showPassword)

  const handleChange = (e) => {
    const { name, value } = e.target
    setState({ ...state, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (state.password !== state.confirmPassword) {
      toast.error("Passwords do not match ❌")
      return
    }

    try {
      const { email, password } = state

      const userCred = await createUserWithEmailAndPassword(_Auth, email, password)

      await updateProfile(userCred.user, {
        displayName: state.username,
        photoURL: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
      })

      await sendEmailVerification(userCred.user)

      toast.success("Verification email sent 📧")
      navigate("/login")

    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">

      <div className="bg-white w-[400px] p-8 rounded-2xl shadow-2xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Account 🚀
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Username */}
          <div>
            <label className="text-sm text-gray-600">Username</label>
            <input
              type="text"
              name="username"
              value={state.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm text-gray-600">Gender</label>
            <div className="flex gap-4 mt-1 text-sm">
              {["male", "female", "others"].map((g) => (
                <label key={g} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={state.gender === g}
                    onChange={handleChange}
                  />
                  {g}
                </label>
              ))}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={state.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
              />
              <span
                onClick={handleToggle}
                className="absolute right-3 top-3 cursor-pointer text-gray-600"
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm text-gray-600">Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={state.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              className="w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg font-semibold transition mt-2"
          >
            Register
          </button>

        </form>

      </div>
    </div>
  )
}

export default Register