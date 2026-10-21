import React from 'react'

const Profile = () => {
  return (
    <div>
        <div className='w-full h-full'><img className=' rounded-2xl relative w-full h-[50vh] contain-content aspect-1/1' src="/back.gif" alt="Profile Image" />
        </div>
        <div className='justify-center items-center  '><img className=' rounded-3xl aspect-1/1 ml-170 my-2  border 2px white items-center absolute z-10 top-90' width={100} height={100}  src="/profilepic.jpg" alt="Profile Image" />
        <div className=' my-0.5 justify-center items-center'>
        <h6 className=' ml-168  white items-center absolute z-10 top-120 m-2'>@Code With Me</h6>
        <h5 className=' ml-172 text-gray-300   white items-center absolute z-10 top-125 m-2'>Emily Collins</h5>
       <div className='ml-157 text-gray-300 top-128 absolute z-10 p-2 m-2'>
        <span>.678K</span>
        <span>.76 posts</span>
        <span>.60 Active users</span>
       </div>
        </div>
        </div>
    </div>
  )
}

export default Profile 