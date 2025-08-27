import React, { useContext, useRef } from 'react'
import { UserContext } from '../../UserContext/UserContext'
import { useForm } from 'react-hook-form'
import  axios  from 'axios';
import { toast } from 'react-hot-toast';

export default function CreatePost() {

    let {user} = useContext(UserContext)
    let {register , handleSubmit} = useForm()
    let fileInput = useRef()

    async function createPostFun(obj) {
        // console.log(obj.body) ; //body
        // console.log(fileInput.current.files[0]) ; //image
        let formData = new FormData()
        formData.append("body" , obj.body)
        formData.append("image" , fileInput.current.files[0])

        try{
            let {data} = await axios.post(`https://linked-posts.routemisr.com/posts`, formData , {
                headers : {
                    token : localStorage.getItem("token")
                }
            })

            if(data.message == "success"){
                toast.success("Post Created")
                setTimeout(()=>{
                    window.location.reload()
                },500) // delay
            }
        } catch(error){
            console.error(error.message)

        }

    }



    return <form onSubmit={handleSubmit(createPostFun)} className='bg-gray-900 rounded-2xl p-5'>
        <h2 className='text-white'>Post Something</h2>
        <div className='flex justify-between items-center my-5'>
            <img {...register("body")} class="w-10 h-10 rounded-full" src= {user ?.photo} alt= {user ?.name} />
        <div className='w-3/4'>
            <input type="text" id="body" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Body" required />
        </div>
        
        
        <label htmlFor='UploadPhoto'>
            <i class="fa-solid fa-images text-white fa-2x"></i>
        </label>
        
        <input ref={fileInput} type='file' hidden name='' id='UploadPhoto'/>
        
        </div>
        
            

        <button type="submit" class="text-white bg-blue-700 w-full hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Create Post</button>

    </form>
}



