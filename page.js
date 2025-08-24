
import React from 'react'
import DBConnection from './utils/config/db';

const HomePage = async() => {
  
  const session = await auth()

  await DBConnection()

  if(!session){
    redirect("/login ")
  }

  return (
    <div>
      
      <h1>welcome to home page</h1>
    </div>
  )
}

export default HomePage