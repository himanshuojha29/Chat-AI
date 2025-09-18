import React from 'react'
import { Outlet } from 'react-router'
import { Quote } from '../components/Quote'

const AuthLayout = () => {
  return (
    <div className="h-screen w-full flex">
        <Outlet></Outlet>
        <Quote/>
    </div>
  )
}

export default AuthLayout