
"use client"
import React, { useEffect, useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';


const Dashboard = () => {
  return (
    <>
    
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />

        <div className='w-screen justify-center items-center flex flex-col gap-10 '>
       <div className=" flex flex-col bg-black w-1/2 h-70% items-center justify-center gap-3 rounded-3xl m-10" >
        <h1 className=" items-center justify-center text-3xl m-4 " >Welcome to your profile</h1>
        <h3 className=" items-center justify-center " >Give your profile a you touch</h3>
        <form>
          <div className='w-auto flex flex-row justify-center items-center gap-5'>
            <label>UserName
                <input type="text" name='username' placeholder='Enter your username' className='border-2 border-gray-300 rounded-md p-2 m-4 w-70%' />
              </label>
              <button className='rounded-lg w-30% relative inline-flex items-center justify-center p-2 m-6 overflow-hidden text-sm font-medium text-heading rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800' type='submit'>Update</button>
            </div>
            <div className='w-auto flex flex-row justify-center items-center gap-5'>
            <label>Cover picture
                <input type="text" name='coverPicture' placeholder='Enter your cover picture URL' className='border-2 border-gray-300 rounded-md p-2 m-4 w-70%' />
              </label>
              <button className='rounded-lg w-30% relative inline-flex items-center justify-center p-2 m-6 overflow-hidden text-sm font-medium text-heading rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800' type='submit'>Update</button>
            </div>
            <div className='w-auto flex flex-row justify-center items-center gap-5'>
            <label>Profile picture
                <input type="text" name='profilePicture' placeholder='Enter your profile picture URL' className='border-2 border-gray-300 rounded-md p-2 m-4 w-70%' />
              </label>    
                <button className='rounded-lg w-30% relative inline-flex items-center justify-center p-2 m-6 overflow-hidden text-sm font-medium text-heading rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800' type='submit'>Update</button>
            </div>
        </form>

       </div>
       </div>
    </>
  )
}

export default Dashboard