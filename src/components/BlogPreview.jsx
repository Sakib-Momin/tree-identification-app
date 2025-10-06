import React from "react";

const BlogPreview = ({ blog }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">
      <img
        src={blog.imageUrl}
        alt={blog.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-semibold text-green-700">{blog.title}</h3>
      <p className="text-gray-600 mt-2 line-clamp-3">{blog.description}</p>
    </div>
  );
};

export default BlogPreview;
