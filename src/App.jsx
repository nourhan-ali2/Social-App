import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Components/Layout/Layout';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import NotFound from './Components/NotFound/NotFound';
import { RouterProvider } from 'react-router-dom';
import Home from './Pages/Home/Home';
import { Toaster } from 'react-hot-toast';
import PostsDetails from './Pages/PostsDetails/PostsDetails';
import { UserContextProvider } from './UserContext/UserContext';
import Profile from './Pages/Profile/Profile';
import EditProfile from './Pages/EditProfile/EditProfile';
import { ProtectRouting } from './ProtectRouting/ProtectRouting';




export default function App() {
  let Routes = createBrowserRouter ([
    {path:"/" , element:<Layout/> , children:[
      {index:true , element:<ProtectRouting> <Home/> </ProtectRouting>},
      {path:"profile" , element:<ProtectRouting> <Profile/> </ProtectRouting>},
      {path:"editProfile" , element:<ProtectRouting> <EditProfile/> </ProtectRouting>},
      {path:"postsDetails/:id" , element:<ProtectRouting> <PostsDetails/> </ProtectRouting>},
      {path:"login" , element:<Login/>},
      {path:"register" , element:<Register/>},
      {path:"*" , element:<NotFound/>},
    ]}
  ])
  return (
    <>
      <UserContextProvider>
      <RouterProvider router = {Routes}/> 
      <Toaster/>
      </UserContextProvider>
      </>
  )
}

