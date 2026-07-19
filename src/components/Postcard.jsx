import { useContext } from "react";
import { Authcontext } from "../context/AuthContext";
import DropDown from "./DropDown/DropDown";
import { Card } from "flowbite-react";
import axios from "axios";
import { data, Link } from "react-router-dom";
import useLikePost from "./handelLike/handelLike";

export default function Postcard({ post, isProfile, setIsOpen,setPostId }) {
    const { mutate: likePost } = useLikePost();

    const { Userdata } = useContext(Authcontext);
  const isLiked = post.likes.includes(Userdata._id);
  return (
    <Card className="bg-slate-400 p-2">
      <div className="flex justify-between items-start">
        <div className="flex gap-4 items-center">
          <img
            className="size-[60px] object-cover rounded-full"
           src={post.user?.photo}
alt={post.user?.name}
          />

          <div className="text-white/70 text-smblock">
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <Link to={`/PostDetails/${post._id}`}>View Post</Link>
            <h2>{post.user.name}</h2>
            <p >{post.body}</p>
          </div>
        </div>

        {(isProfile || Userdata?._id === post.user._id) && (
<DropDown postid={post._id} />        )}

      </div>

      {post.image && <img className="w-full h-[300px] object-contain rounded-xl my-3" src={post.image} alt="" />}

      <div className="flex justify-between items-center mt-4 border-t pt-3">

  <button
        onClick={() => likePost(post._id)}
  className={`flex gap-2 items-center ${
    isLiked ? "text-red-600" : "text-gray-600"
  }`}
>
  {isLiked ? "❤️" : "🤍"} Like ({post.likes.length})
</button>

  <button
    className="flex gap-2 items-center text-gray-600" onClick={()=>{setIsOpen(true); setPostId(post._id)} }>
    💬 Comment
  </button>

  <button
    className="flex gap-2 items-center text-gray-600"
  >
↗️ Share

  </button>

</div>  
    </Card>
  );
}