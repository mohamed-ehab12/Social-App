import React from "react";

export default function Comment({ Comment }) {
  return (
    <div className="flex gap-3">
      <img
        src={Comment.commentCreator.photo}
        alt={Comment.commentCreator.name}
        className="w-11 h-11 rounded-full object-cover"
      />

      <div className="flex-1">
        <div className="bg-gray-100 rounded-2xl px-4 py-3">
          <h3 className="font-semibold text-gray-800">
            {Comment.commentCreator.name}
          </h3>

          <p className="text-gray-700 mt-1">
            {Comment.content}
          </p>
        </div>

        <div className="flex gap-4 text-sm text-gray-500 mt-2 ml-2">
          <button className="hover:text-red-500 transition-colors">
            ❤️ Like
          </button>

          <button className="hover:text-blue-600 transition-colors">
            💬 Reply
          </button>

          <span>
            {new Date(Comment.createdAt).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}