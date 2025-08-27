import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import * as Zod from 'zod'



const schema = Zod.object({
  name : Zod.string().nonempty("Name is Required").max(20,"Max Char 20").min(3,"Min Char 3"),
  email : Zod.string().nonempty("Email is Required").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Email in valid"),
  password : Zod.string().nonempty("Password is Required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    "Password Must Contain Minimum eight characters , at latest one uppercase letter , one lowercase letter , one number and one special character :"),
    rePassword : Zod.string("rePassword is Required"),
    gender : Zod.string().nonempty("Gender is Required").regex(/^(male|female)$/,"Invalid gender"),
    dateOfBirth : Zod.coerce.date().refine((val)=>{
      let nowDate = new Date().getFullYear()
      let DateOfBirth = val.getFullYear()
      return (nowDate - DateOfBirth >= 19)

    },"Date Of Birth is Invalid")
}).refine((data)=> data.password == data.rePassword, {
  message : "Password and rePassword Must be Same",
  path : ["rePassword"]
})


export default function () {

  let {register , handleSubmit , formState : {errors}} = useForm({
    resolver :zodResolver(schema)
  })
  let navigate = useNavigate()

  async function handleRegister(value){
    let response = await axios.post("https://linked-posts.routemisr.com/users/signup",value).catch((err)=>{

      toast.error(err.response.data.error)

    })
    console.log(response);
    
    if(response?.data?.message == "success"){
      //Login
      toast.success("Account Created Successfully")
      navigate("/login")

    }
    }
  return (
    <div>
      <h1>Register</h1>
      

<form onSubmit={handleSubmit(handleRegister)} className="max-w-sm mx-auto">
  <div className="mb-5">
    <label for="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Name</label>
    <input  {...register("name")
    } 
    type="text" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Nourhan Ali"  />
  {
    errors.name && <p className='text-red-500'>{errors.name.message}</p>
  }
  
  </div>

  <div className="mb-5">
    <label for="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input {...register("email")} type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" />
  {
    errors.email && <p className='text-red-500'>{errors.email.message}</p>
  }
  
  </div>


  <div className="mb-5">
    <label for="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input {...register("password")}type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
  {
    errors.password && <p className='text-red-500'>{errors.password.message}</p>
  }
  
  </div>


  <div className="mb-5">
    <label for="rePassword" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Password</label>
    <input {...register("rePassword")}type="password" id="rePassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
  {
    errors.rePassword && <p className='text-red-500'>{errors.rePassword.message}</p>
  }
  
  </div>


  <label for="gender" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select an option</label>
  <select  {...register("gender")} id="gender" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
    <option value="male">Male</option>
    <option value="female">Female</option>
    
  </select>

  {
    errors.gender && <p className='text-red-500'>{errors.gender.message}</p>
  }


  <div className="mb-5">
    <label for="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter Date Of Birth</label>
    <input {...register("dateOfBirth")} type="date" id="dateOfBirth" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
  {
    errors.dateOfBirth && <p className='text-red-500'>{errors.dateOfBirth.message}</p>
  }
  
  </div>

  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>
</form>




    </div>
  )
}
