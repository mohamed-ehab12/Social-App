import { Card } from "flowbite-react";
import React from "react";

export default function Postcard({ post }) {
  const { body, com0ments, createdAt, image, id } = post;
  const { name, photo, _id } = post.user;

  return (
    <>
      <Card className="bg-sky-950">
        <div className="flex gap-4   ">
          <img
            className="size-17.5 object-cover rounded-full"
            src={photo}
            alt=""
          />

          <div>
            <span className="text-white text-lg block">{name}</span>
            <span className="text-white text-lg block">
              {createdAt.split("T")[0]}
            </span>

            <p className="text-2xl text-white">{body}</p>
          </div>
        </div>

        {image && (
          <img src={image} className="h-150 object-contain" alt="" />
        )}
      </Card>
    </>
  );
}
