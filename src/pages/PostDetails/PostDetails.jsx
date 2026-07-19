import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useParams } from "react-router-dom";
import Postcard from "../../components/Postcard";

export default function PostDetails() {
  const { id } = useParams();

  const { data } = useQuery({
    queryFn: getSinglePost,
    queryKey: ["singelpost", id],
    enabled: Boolean(id),
  });

 async function getSinglePost() {
  const response = await axios.get(
    `https://route-posts.routemisr.com/posts/${id}`,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  console.log(response.data);

  return response.data.data.post;
}

  return (
    <>
<div className=" fixed inset-0 z-50 bg-black/70 flex justify-center items-center p-4">
  <div className="w-full max-w-xl">
    {data && <Postcard post={data} />}
  </div>
</div>
    </>
  );
}