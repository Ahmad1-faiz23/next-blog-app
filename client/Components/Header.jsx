"use client";

import { assets } from "@/Assets/assets";
import Image from "next/image";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Header = () => {

  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", email);

    const response = await axios.post("/api/email", formData);

    if (response.data.success) {
      toast.success(response.data.msg);
      setEmail("");
    } else {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="bg-[#f3f3f3]">

      {/* Navbar */}
      <div className="py-4 px-4 sm:px-8 md:px-16">
        <div className="flex justify-between items-center">

          <Image
            src={assets.logo}
            width={120}
            height={40}
            alt="logo"
            className="w-[90px] sm:w-[110px] md:w-[130px] h-auto"
          />

          <button className="text-sm sm:text-base px-4 py-2 border border-black bg-white shadow-[-5px_5px_0px_#000] hover:translate-x-[3px] hover:-translate-y-[3px] hover:shadow-none transition duration-200">
            Get started →
          </button>

        </div>
      </div>

      {/* Hero */}
      <div className="text-center px-4 mt-12 pb-12">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Latest Blogs
        </h1>

        <p className="mt-6 text-sm sm:text-base text-gray-600 max-w-[550px] mx-auto leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever.
        </p>

        {/* Subscribe Box */}
        <form
          onSubmit={onSubmitHandler}
          className="flex items-center max-w-[360px] mx-auto mt-8 border border-black bg-white shadow-[-5px_5px_0px_#000]"
        >

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-3 text-sm outline-none"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />

          <button
            type="submit"
            className="border-l border-black px-5 py-3 text-sm"
          >
            Subscribe
          </button>

        </form>

      </div>

    </div>
  );
};

export default Header;