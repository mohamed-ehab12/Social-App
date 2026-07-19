
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Postcard from '../../components/Postcard';
import Cardskeleton from '../../components/cardskeleton/Cardskeleton';
import { useQuery } from '@tanstack/react-query';
import AddPost from '../addpost/AddPost';
import CommentsWapper from '../../components/CommentsWapper/CommentsWapper';
export default function Posts() {
const[PostId , setPostId] = useState()
      const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);


const{ data:posts , isLoading ,isFetched , isFetching , isError , refetch} =  useQuery({
  queryFn:getAllPosts,
  queryKey:['allposts'],
})

  // const [posts , setallposts] = useState(null)

async function getAllPosts() {
  try {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data.data.posts;
  } catch (err) {
    console.log(err);
  }
}



  return  <>
<div className="w-full md:w-[50%] bg-slate-600 mx-auto">

<AddPost/>
</div>


<div className='md:w-[50%] mx-auto '>
{isLoading && <Cardskeleton/>}
{isFetched&& posts?.map((post) => (
  <Postcard key={post._id} post={post} setIsOpen={setIsOpen} setPostId={setPostId} />
)) }



</div> 
<CommentsWapper PostId={PostId} handleClose={handleClose}  isOpen={isOpen}/>
  
  </> 
   
  
}
