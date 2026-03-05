"use client";

import { useState, useEffect } from "react";
import BlogItem from "./BlogItem";
import axios from "axios";

export default function BlogList() {
  const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const response = await axios.get("/api/blog");
      setBlogs(response.data.blogs);
    };

    fetchBlogs();
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-6">

      {/* Category Menu */}
      <div className="flex justify-center gap-6 my-10 flex-wrap">
        {["All", "Technology", "Startup", "Lifestyle"].map((item) => (
          <button
            key={item}
            onClick={() => setMenu(item)}
            className={`py-1 px-4 rounded-sm ${
              menu === item ? "bg-black text-white" : "border border-black"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
        {blogs
          .filter((item) => menu === "All" || item.category === menu)
          .map((item) => (
            <BlogItem
              key={item._id}
              id={item._id}
              image={item.image}
              title={item.title}
              description={item.description}
              category={item.category}
            />
          ))}
      </div>

    </div>
  );
}