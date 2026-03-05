"use client";

import BlogTableItem from "@/Components/AdminComponents/BlogTableItem";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Page = () => {

  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    const response = await axios.get("/api/blog");

    if (response.data.success) {
      setBlogs(response.data.blogs);
    }
  };

  const deleteBlog = async (mongoId) => {

    const response = await axios.delete("/api/blog", {
      params: {
        id: mongoId
      }
    });

    if (response.data.success) {
      toast.success(response.data.msg);
      fetchBlogs();
    }

  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16">

      <h1 className="text-xl font-semibold">All Blogs</h1>

      <div className="relative h-[80vh] max-w-[850px] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide">

        <table className="w-full text-sm text-gray-500">

          <thead className="text-sm text-gray-700 bg-gray-100 text-left uppercase">
            <tr>
              <th className="hidden sm:block px-6 py-3">Author</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((item, index) => (
              <BlogTableItem
                key={index}
                mongoId={item._id}
                title={item.title}
                author={item.author}
                authorImg={item.authorImg}
                date={item.date}
                deleteBlog={deleteBlog}
              />
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Page;