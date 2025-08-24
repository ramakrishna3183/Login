'use client'
import Link from 'next/link';
import { registerAction } from '../serverAction/registerAction'
import React, { useState } from 'react'

const RegisterForm = () => {
    const[username,setUsername] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState(""); 

    const registerHandler = async(e) => {
        e.preventDefault();
        

        const userRegisterDetails = {username, email, password}
            console.log(userRegisterDetails)

            try {
                const response = await registerAction(userRegisterDetails);
                if(response.sucess){
                    alert("Registration Sucessful")
                }

            } catch (error) {
                console.log(error)
                
            }
        }
    
  return (
    <div className='formContainer'>
        <h1>Register form</h1>
        <form onSubmit={registerHandler} className='formSection'>
            <h3>Username</h3>
            <input type="text" onChange={(e)=>setUsername(e.target.value)} />
            <h3>Email</h3>
            <input type="email" onChange={(e)=>setEmail(e.target.value)} />
            <h3>Password</h3>           
            <input type="password" onChange={(e)=>setPassword(e.target.value)} />
            <br /><br />
            <button type="submit">Register</button>
        </form>    
            <Link href="/login">
            Alredy Registered? login
            </Link>
        </div>
  )
}

export default RegisterForm