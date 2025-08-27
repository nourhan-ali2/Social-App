import React from 'react'
import { useForm } from 'react-hook-form'
import  axios  from 'axios';
import { useContext } from 'react';
import { UserContext } from '../../UserContext/UserContext';
import toast from 'react-hot-toast';

export default function EditProfile () {

  let {getUserData} = useContext(UserContext)

  let {register , handleSubmit} = useForm()
  async function UploadProfilePhoto (value){
    let formData = new FormData()
    formData.append("photo",value.photo[0])
    try{
      let {data} = await axios.put (`https://linked-posts.routemisr.com/users/upload-photo`,formData , {
        headers : {
          token : localStorage.getItem("token")
        }
      });

      if(data.message == "success"){
        getUserData()
        toast.success("Image Updated")
      }
      
    }catch(error) {
      console.error(error.message)
    }
    



  }
  return (
    <div>

      <form onSubmit={handleSubmit(UploadProfilePhoto)}>
        
      <div class="flex items-center justify-center w-full">
      <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
        <div class="flex flex-col items-center justify-center pt-5 pb-6">
            <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p class="mb-2 text-sm text-gray-500 dark:text-gray-400"><span class="font-semibold">Click to upload</span> or drag and drop</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <input {...register("photo")} id="dropzone-file" type="file" class="hidden" />
      </label>
    </div> 

    <button type="submit" className=" m-5 text-white  bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Upload Profile Photo</button>

      </form>

    </div>
  )
}
