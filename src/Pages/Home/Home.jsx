import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CreatePost from './../../Components/CreatePost/CreatePost';
import PostOptions from './../../Components/PostOptions/PostOptions';
import { UserContext } from '../../UserContext/UserContext';



export default function Home() {

  let [postsList , setPosts] = useState ([])
  let {user} = useContext(UserContext)

useEffect(()=>{
  getAllPosts()
},[])


async function getAllPosts() {
  try {
    let { data } = await axios.get(`https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt`, {
      headers: {
        token: localStorage.getItem("token")
      }
    });

    if (data.message === "success") {
      setPosts(data.posts);
    }
  } catch (error) {
    console.error(error.message);
  }
}

return (
  <div className='w-3/6 mx-auto'>

    < CreatePost/>



    {postsList.map((post) => {
      let { _id, body, image, user: { name, photo }, createdAt, comments } = post;
      let userPostId = post.user._id // Id Added post
      let userLoginId = user._id // User Login

      return (
        <div key={_id} className='cardItem p-5 my-5 rounded-3xl bg-gray-900'>
          <div className='cardBody'>
            <div className='cardItem-Avatar'>       
              <div className='flex justify-between items-center'>
                <div className="flex items-center gap-4">
                <img className="w-10 h-10 rounded-full" src={photo} alt="" />
                <div className="font-medium dark:text-white">
                  <div>{name}</div>
                  <div className="text-sm text-gray-500 dark:text-white">
                    {new Date(createdAt).toLocaleDateString()}  
                    {" "} 
                    {new Date(createdAt).toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
      
              {userPostId == userLoginId && < PostOptions postId={_id} />
}
              
              

              </div>
            </div>

            <p className='text-white my-5'>{body}</p>
            {image && <img src={image} className='w-full rounded-2xl' alt={body} />}
          </div>

          <div className='cardFooter mt-5'>
            <div className='flex justify-between'>
              <h1 className='text-white'>{comments.length} Comments</h1>
              <Link to={'/PostsDetails/' + _id} className='text-blue-800'>See Post Details</Link>
            </div>

            {comments.length > 0 && (
              <div className='bg-gray-600 p-5 rounded-2xl my-5'>
                <div className='cardItem-Avatar'>       
                  <div className="flex items-center gap-4">
                    <img 
                      className="w-10 h-10 rounded-full" 
                      src={comments[comments.length - 1].commentCreator.photo} 
                      alt="" 
                    />
                    <div className="font-medium dark:text-black">
                      <div>{comments[comments.length - 1].commentCreator.name}</div>
                      <div className="text-sm text-gray-500 dark:text-black">
                        {new Date(comments[comments.length - 1].createdAt).toLocaleDateString()}  
                        {" "}
                        {new Date(comments[comments.length - 1].createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
                <h3>{comments[comments.length - 1].content}</h3>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>
)}

