import React, { useEffect } from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../components/Sidebar'
import "./HomeLayout.css"
import socket from "../webSocket/socket";

const HomeLayout = () => {
  useEffect(()=>{
    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      if (socket.connected) {
        socket.disconnect();
      }
    };

  },[])

  return (
    <div className='main'>
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default HomeLayout