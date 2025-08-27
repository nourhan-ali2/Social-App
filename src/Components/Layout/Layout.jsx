import React from 'react'
import Navbar from './../Navbar/Navbar';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <Navbar/>
      <div className='w-3/4 mx-auto my-5'></div>
      <Outlet/>
    </div>
  )
}
