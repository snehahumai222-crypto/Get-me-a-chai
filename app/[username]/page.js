import React from 'react'

export default async function Username({ params }) {
  const { username } = (await params) || {}
  
  console.log('Dynamic /[username] page params:', username)

  return (
    <div className='text-white font-lg'>
      {username || 'no username provided — make sure you visit /<username> in the URL'}
    </div>
  )
}