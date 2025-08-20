import React, { useState } from 'react'
import { Button, Label, TextInput, Select } from "flowbite-react";
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { GoogleLoginAPI, loginAPI, registerAPI } from '../services/allAPI';

function Auth({ register }) {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
    role: "" 
  })

  const navigate = useNavigate()

  // REGISTER HANDLER
  const handleRegister = async () => {
    const { username, email, password, role } = userDetails
    if (!username || !email || !password || !role) {
      toast.warn("Please fill the form!", { position: "top-center" })
    } else {
      try {
        const result = await registerAPI(userDetails)
        console.log(result);
        if (result.status === 200) {
          toast.success("Registration Successful!", { position: "top-center" })
          setUserDetails({ username: "", email: "", password: "", role: "" })
          setTimeout(() => navigate('/login'), 2000)
        } else {
          toast.error(result.response.data, { position: "top-center" })
        }
      } catch (err) {
        console.log(err)
      }
    }
  }

  // LOGIN HANDLER
  const handleLogin = async () => {
    const { email, password } = userDetails
    if (!email || !password) {
      toast.warn("Please fill the form!", { position: "top-center" })
    } else {
      try {
        const result = await loginAPI(userDetails)
        console.log(result);
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
          sessionStorage.setItem("token", JSON.stringify(result.data.token))
          toast.success("Login Successful!", { position: "top-center" })
          setUserDetails({ username: "", email: "", password: "", role: "" })

          // navigate based on email
          if (result.data.user.email === "admin@gmail.com") {
            navigate('/admin-home')
          } else if (result.data.user.role === "artist") {
            navigate('/artist-home')
          } else {
            navigate('/')
          }
        } else {
          toast.error(result.response.data, { position: "top-center" })
        }
      } catch (err) {
        console.log(err)
      }
    }
  }

  // GOOGLE AUTH HANDLER
  const handleGoogleAuth = async (credentialResponse) => {
    console.log(credentialResponse);
    
    const decode = jwtDecode(credentialResponse.credential)
    console.log(decode);
    
    try {
      const result = await GoogleLoginAPI({
        username: decode.name,
        email: decode.email,
        password: 'googlepswd',
        role: "user", // default google login as user
        photo: decode.picture
      })
      if (result.status === 200) {
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", JSON.stringify(result.data.token))
        toast.success("Login Successful!", { position: "top-center" })
        setTimeout(() => {
          // navigate based on email
          if (result.data.user.email === "admin@gmail.com") {
            navigate('/admin-home')
          } else if (result.data.user.role === "artist") {
            navigate('/artist-home')
          } else {
            navigate('/')
          }
        }, 2000)
      }
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      <div className="bg-[url('https://i.pinimg.com/originals/98/96/8f/98968fd4cdeeb3302a2791b2e7cb9a02.jpg')] bg-cover bg-center bg-fixed h-screen flex justify-center">
        <div className="basis-128"></div>
        <div className="basis-128">
          <form className="flex max-w-md flex-col gap-4 mt-28 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl">
            <h1 className="text-center text-[#d62e61] text-3xl font-bold">
              {register ? "Register" : "Login"} to KalaKendra
            </h1>

            {register && (
              <>
                {/* Username */}
                <div>
                  <Label htmlFor="username" className="!text-[#6E0D25]">Username</Label>
                  <TextInput
                    id="username"
                    type="text"
                    placeholder="John Doe"
                    value={userDetails.username}
                    onChange={e => setUserDetails({ ...userDetails, username: e.target.value })}
                    required
                  />
                </div>

                {/* Role Select */}
                <div>
                  <Label htmlFor="role" className="!text-[#6E0D25]">Select Role</Label>
                  <Select
                    id="role"
                    value={userDetails.role}
                    onChange={e => setUserDetails({ ...userDetails, role: e.target.value })}
                    required
                  >
                    <option value="">Choose a role</option>
                    <option value="user">User</option>
                    <option value="artist">Artist</option>
                  </Select>
                </div>
              </>
            )}

            {/* Email */}
            <div>
              <Label htmlFor="email1" className="!text-[#6E0D25]">Your email</Label>
              <TextInput
                id="email1"
                type="email"
                placeholder="name@gmail.com"
                value={userDetails.email}
                onChange={e => setUserDetails({ ...userDetails, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password1" className="!text-[#6E0D25]">Your password</Label>
              <TextInput
                id="password1"
                type="password"
                value={userDetails.password}
                onChange={e => setUserDetails({ ...userDetails, password: e.target.value })}
                required
              />
            </div>

            {/* Register or Login Button */}
            {register ? (
              <div className="flex flex-col">
                <Button type="button" onClick={handleRegister} className="!bg-[#d62e61] hover:!bg-pink-600">
                  Sign Up
                </Button>
                <p className="text-center mt-3 text-sm">
                  Already a member?{" "}
                  <Link to={"/login"} className="text-[#d62e61] font-medium hover:underline">
                    Login Now!
                  </Link>
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                <Button type="button" onClick={handleLogin} className="!bg-[#d62e61] hover:!bg-pink-600">
                  Sign In
                </Button>
                <p className="text-center mt-3 text-sm">
                  New here?{" "}
                  <Link to={"/register"} className="text-[#d62e61] font-medium hover:underline">
                    Register Now!
                  </Link>
                </p>
                <div className="m-2 text-center">------------------ or ------------------</div>
                <GoogleLogin 
                  onSuccess={credentialResponse => handleGoogleAuth(credentialResponse)}
                  onError={() => console.log("Login Failed")}
                />
              </div>
            )}
          </form>
        </div>
        <div className="basis-128"></div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Auth
