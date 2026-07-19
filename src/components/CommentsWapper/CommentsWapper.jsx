import React from 'react'

import { Button, Drawer, DrawerHeader, DrawerItems } from "flowbite-react";
import { useState } from "react";
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Cardskeleton from '../cardskeleton/Cardskeleton';
import Skeleton from 'react-loading-skeleton';
import Comment from '../Comment/Comment';
import { useForm } from 'react-hook-form';

export default function CommentsWapper({isOpen,handleClose, PostId}) {
   const queryClient = useQueryClient()
const{data , isLoading , isFetched  } =  useQuery({
    queryFn:GetPostComment,
    queryKey:['postcomment' , PostId ],
    enabled:Boolean(PostId)
 })

  const {mutate}= useMutation({
mutationFn:handelComment,
onSuccess:()=> {
  queryClient.invalidateQueries(['postcomment' , PostId ])
  reset({ content:''})
}

})


 const { register , handleSubmit , reset} = useForm({
defaultValues:{
    content:'',
}

 })

 async function GetPostComment (){

     const {data}= await axios.get(`https://route-posts.routemisr.com/posts/${PostId}/comments?page=1&limit=10`,{
        headers:{
            token:localStorage.getItem('token')
        }
    })
console.log(data.data.comments);
return data.data.comments
}



async function handelComment(values) {
  const datasend = {
    content: values.content,
  };

  console.log(datasend);

  try {
    const { data } = await axios.post(
      `https://route-posts.routemisr.com/posts/${PostId}/comments`,
      datasend,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    console.log(data);
  } catch (err) {
    console.log(err.response?.data);
  }
  return data;
}

  return<>
  
    
      <Drawer className='h-[600px] w-full mx-auto' open={isOpen} onClose={handleClose}>
        <DrawerHeader title="Comments" />


    {isLoading && <Skeleton width={'100%'} height={'100%'} count={50}  baseColor="#09c"/>}
<DrawerItems>
  <div className="flex flex-col h-[85vh]">

    <div className="flex-1 overflow-y-auto space-y-5 pr-2">
      {isFetched &&
        data.map((comm) => (
          <Comment
            key={comm._id}
            Comment={comm}
          />
        ))}
    </div>

<form  onSubmit={handleSubmit(mutate)}>
  <div className="border-t pt-4 mt-4">
        <div className="flex gap-3">
          <img
            src="https://i.pravatar.cc/150?img=5"
            alt=""
            className="w-10 h-10 rounded-full"
          />

          <input
            type="text"
            {...register('content')}
            placeholder="Write a comment..."
            className="flex-1 rounded-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />

          <button type='submit' className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-full">
            Send
          </button>
        </div>
      </div>

</form>
  
  
   </div>
</DrawerItems>
      </Drawer>
  </>



}
