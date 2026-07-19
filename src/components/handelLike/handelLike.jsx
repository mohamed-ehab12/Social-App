// hooks/useLikePost.js

import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useLikePost() {

  const queryClient = useQueryClient();

  async function handleLike(postId) {
    const { data } = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/like`,
      {},
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
console.log(data);

    return data;
  }

  return useMutation({
    mutationFn: handleLike,
   onSuccess: () => {
  queryClient.invalidateQueries({
    queryKey: ["posts"],
  });
}
  });

  return (
    <div>handelLike</div>
  )
}
