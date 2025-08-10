import React from 'react'
// import { Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Home = () => {
      const navigate = useNavigate();

   function backHandler() {
        navigate(-1);
    }
  return (
    <div>
    
        This is my HomePage
        <button onClick={backHandler}>GO back</button>
      
    </div>
  )
}

export default Home
