import React, { useContext, useState } from 'react'
import AddPost from '../addpost/AddPost'
import { Authcontext } from '../../context/AuthContext'
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Cardskeleton from '../../components/cardskeleton/Cardskeleton';
import Postcard from '../../components/Postcard';
import CommentsWapper from '../../components/CommentsWapper/CommentsWapper';

export default function Profile() {
  const { Userdata } = useContext(Authcontext)
   const[PostId , setPostId] = useState()
      const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

async function getuserposts() {
  const res = await axios.get(
    `https://route-posts.routemisr.com/users/${Userdata._id}/posts`,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  console.log("posts returned:", res.data.data.posts);
  return res.data.data.posts;
}
const {
  data: posts,
  isLoading,
  isSuccess,
  isError,
} = useQuery({
  queryKey: ["userpost"],
  queryFn: getuserposts,
  enabled: !!Userdata?._id,
});
  return (
    <div className="w-full md:w-[50%] bg-slate-600 mx-auto">
      <AddPost />

      {isLoading && <Cardskeleton />}
      {isError && (
        <p className="text-red-400 text-center py-4">
          Couldn't load your posts. Please try again.
        </p>
      )}
      {isSuccess && posts?.length === 0 && (
        <p className="text-gray-300 text-center py-4">No posts yet.</p>
      )}
  {isSuccess &&
  posts?.map((post) => (
    <Postcard
      key={post._id}
      post={post}
      isProfile={true}
      setIsOpen={setIsOpen} setPostId={setPostId}
    />

  ))}
    <CommentsWapper PostId={PostId} handleClose={handleClose}  isOpen={isOpen}/>
    </div>

  )
} 