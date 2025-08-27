import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PostsDetails() {
let { id } = useParams();

let [post, setPost] = useState(null);

useEffect(() => {
    getPostsDetails();
}, []);

async function getPostsDetails() {
    try {
    let { data } = await axios.get(`https://linked-posts.routemisr.com/posts/${id}`,
        {
        headers: {
            token: localStorage.getItem("token"),
        },
        }
    );

    setPost(data.post);
    } catch (error) {
    console.error(error);
    }
}

return (
    <div>
        {post && (
        <div className="cardItem p-5 my-5 rounded-3xl bg-gray-900">
        <div className="cardBody">
            <div className="cardItem-Avatar">
            <div className="flex items-center gap-4">
                <img className="w-10 h-10 rounded-full"src={post.user.photo}alt=""/>
                <div className="font-medium dark:text-white">
                <div>{post.user.name}</div>
                <div className="text-sm text-gray-500 dark:text-white">
                    {new Date(post.createdAt).toLocaleDateString()}{" "}
                    {new Date(post.createdAt).toLocaleTimeString()}
                </div>
                </div>
            </div>
            </div>

            <p className="text-white my-5">{post.body}</p>
            {post.image && (<img src={post.image}className="w-full rounded-2xl"alt={post.body}/>)}
        </div>

        <div className="cardFooter mt-5">
            <div className="flex justify-between">
            <h1 className="text-white">{post.comments.length} Comments</h1>
            </div>

            {post.comments.length > 0 && (
            <div className="bg-gray-600 p-5 rounded-2xl my-5">
                <div className="cardItem-Avatar">
                <div className="flex items-center gap-4">
                    <img
                    className="w-10 h-10 rounded-full"
                    src={
                        post.comments[post.comments.length - 1].commentCreator
                        .photo
                    }
                    alt=""
                    />
                    <div className="font-medium dark:text-black">
                    <div>
                        {
                        post.comments[post.comments.length - 1].commentCreator
                            .name
                        }
                    </div>
                    <div className="text-sm text-gray-500 dark:text-black">
                        {new Date(
                        post.comments[post.comments.length - 1].createdAt
                        ).toLocaleDateString()}{" "}
                        {new Date(
                        post.comments[post.comments.length - 1].createdAt
                        ).toLocaleTimeString()}
                    </div>
                    </div>
                </div>
                </div>
                <h3>{post.comments[post.comments.length - 1].content}</h3>
            </div>
            )}
        </div>
        </div>
    )}
    </div>
);
}


