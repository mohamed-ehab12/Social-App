import React, { useState } from "react";
import { FaImages } from "react-icons/fa";
import { useForm } from "react-hook-form";
import {
  Button,
  Card,
  FileInput,
  Label,
  Select,
  Textarea,
} from "flowbite-react";
import axios from "axios";
import {
  HiOutlinePencilSquare,
  HiOutlinePhoto,
  HiOutlineFaceSmile,
  HiOutlineMapPin,
  HiOutlinePaperAirplane,
  HiOutlineGlobeAlt,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import { useMutation, useQueryClient } from "@tanstack/react-query";
export default function AddPost() {

 const queryClient  =useQueryClient()
 const {mutate} =useMutation({
mutationFn:handleAddPost, 
onSuccess:() =>{
  console.log("susessss");
  queryClient.invalidateQueries(['allposts'])
    queryClient.invalidateQueries({ queryKey: ['userpost'] });

},onError:()=>{
  console.log('erroooooooor');
  
}

 })




const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();


async function handleAddPost(values) {
  const formData = new FormData();

  formData.append("body", values.body);

  if (values.image && values.image.length > 0) {
    formData.append("image", values.image[0]);
  }

  const { data } = await axios.post(
    "https://route-posts.routemisr.com/posts",
    formData,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}
  

  return (
    <div className=" py-10">

      {/* Add Post */}

   <form
        onSubmit={handleSubmit(mutate)}
        className="w-full  max-w-5xl"
      >
        <Card  className="rounded-3xl flex justify-end shadow-2xl border-0 bg-sky-400  overflow-hidden">

          {/* HEADER */}
          <div className="flex items-center gap-3 border-b px-4 py-2">
            <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center">
              <HiOutlinePencilSquare className="text-blue-600 text-4xl" />
            </div>

            <div>
              <h2 className="text-4xl text-white font-bold">
                Create New Post
              </h2>
              <p className="text-gray-500 mt-1">
                Share your thoughts with the world
              </p>
            </div>
          </div>

   
            {/* TEXTAREA */}
            <Textarea
              rows={2}
              placeholder="What's on your mind?"
              className="rounded-2xl text-lg"
              {...register("body", {
                required: "Post content is required",
              })}
            />

            {errors.body && (
              <p className="text-red-500 mt-2">
                {errors.body.message}
              </p>
            )}

            {/* UPLOAD */}
<div className=" w-full flex justify-center text-center">

            <Label
              htmlFor="image"
              className="  border-2 border-dashed border-blue-300 m-auto  rounded-2xl  w-full    hover:bg-blue-50 transition"
            >
              <HiOutlinePhoto className="text-6xl text-blue-600 m-auto" />

              <h3 className="text-2xl font-semibold text-blue-700 ">
                Add a photo
              </h3>

              <p className="text-gray-500">
                Click to upload or drag and drop
              </p>

              <span className="text-gray-400 text-sm">
                JPG, PNG or GIF (Max. 5MB)
              </span>

              <FileInput
                id="image"
                className="hidden"
                {...register("image")}
              />
            </Label>
</div>


          {/* FOOTER */}
          <div className="border-t px-4 py-3 flex justify-between items-center">

            <div className="flex gap-8">
              <button type="button" className="flex  text-white  items-center gap-2">
                <HiOutlinePhoto className="text-2xl text-green-500" />
                Photo
              </button>

              <button type="button" className="flex   text-white items-center gap-2">
                <HiOutlineFaceSmile className="text-2xl text-yellow-500" />
                Feeling
              </button>

              <button type="button" className="flex text-white items-center gap-2">
                <HiOutlineMapPin className="text-2xl  text-red-500" />
                Location
              </button>
            </div>

            <Button
              type="submit"
              size="xl"
              className="rounded-xl"
            >
              <HiOutlinePaperAirplane className="mr-2 text-xl" />
              Create Post
            </Button>

          </div>

        </Card>
      </form>

     

    </div>
  );
} 