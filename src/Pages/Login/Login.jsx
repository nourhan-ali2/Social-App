import React, { useContext } from 'react'
import axios from 'axios'
import { useForm} from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import * as Zod from 'zod'
import { UserContext, UserContextProvider } from '../../UserContext/UserContext';



const schema = Zod.object({
  email : Zod.string().nonempty("Email is Required").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Email is Valid"),
  password : Zod.string().nonempty("Password is Required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password is Valid")
})

export default function Login () {

  let {register , handleSubmit , formState: {errors}} = useForm({
    resolver : zodResolver(schema)
  })
  let {getUserData} = useContext( UserContext )
  let navigate = useNavigate()

    async function handleLogin(value){
    let response = await axios.post("https://linked-posts.routemisr.com/users/signin",value).catch((err)=>{
      toast.error(err.response.data.error)

    })
    console.log(response);
    
    if(response?.data?.message == "success"){

      localStorage.setItem("token",response.data.token)
      //Home

      toast.success("Login Success")
      getUserData()
      navigate("/")

    }
    }
  return (
    <div>
      <h1>Login</h1>
      

<form onSubmit={handleSubmit(handleLogin)} className="max-w-sm mx-auto">

  <div className="mb-5">
    <label for="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input {...register("email")} type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" />
    

    {
      errors.email && <p className='text-red-500'>{errors.email.message}</p>
    }

</div>

  <div className="mb-5">
    <label for="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input {...register("password")}type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  {
    errors.password && <p className='text-red-500'>{errors.password.message}</p>
  }
  
  </div>

  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login</button>
</form>




    </div>
  )
}

