"use client";

import { assets } from "@/Assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Page = () => {

  const [image, setImage] = useState(false);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    title: "",
    description: "",
    category: "Startup",
    author: "Alex Bennett",
    authorImg: "/author_img.png",
  });

  // Handle input change
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please upload thumbnail");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("author", data.author);
      formData.append("authorImg", data.authorImg);
      formData.append("image", image);

      const response = await axios.post("/api/blog", formData);

      if (response.data.success) {
        toast.success(response.data.msg);

        // Reset form
        setData({
          title: "",
          description: "",
          category: "Startup",
          author: "Alex Bennett",
          authorImg: "/author_img.png",
        });

        setImage(false);

      } else {
        toast.error(response.data.msg || "Something went wrong");
      }

    } catch (error) {
      console.log(error);
      toast.error("Server Error");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="pt-5 px-5 sm:pt-12 sm:pl-16"
    >

      {/* Upload Thumbnail */}
      <p className="text-xl">Upload thumbnail</p>

      <label htmlFor="image">
        <Image
          className="mt-4 cursor-pointer"
          src={!image ? assets.upload_area : URL.createObjectURL(image)}
          width={140}
          height={70}
          alt="upload"
        />
      </label>

      <input
        type="file"
        id="image"
        hidden
        onChange={(e) => setImage(e.target.files[0])}
      />

      {/* Blog Title */}
      <p className="text-xl mt-4">Blog title</p>

      <input
        name="title"
        value={data.title}
        onChange={onChangeHandler}
        className="w-full sm:w-[500px] mt-4 px-4 py-3 border"
        type="text"
        required
      />

      {/* Blog Description */}
      <p className="text-xl mt-4">Blog Description</p>

      <textarea
        name="description"
        value={data.description}
        onChange={onChangeHandler}
        className="w-full sm:w-[500px] mt-4 px-4 py-3 border"
        rows={6}
        required
      />

      {/* Blog Category */}
      <p className="text-xl mt-4">Blog category</p>

      <select
        name="category"
        value={data.category}
        onChange={onChangeHandler}
        className="w-40 mt-4 px-4 py-3 border"
      >
        <option value="Startup">Startup</option>
        <option value="Technology">Technology</option>
        <option value="Lifestyle">Lifestyle</option>
      </select>

      <br />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="mt-6 px-8 py-3 bg-black text-white disabled:opacity-60"
      >
        {loading ? "Adding..." : "ADD BLOG"}
      </button>

    </form>
  );
};

export default Page;