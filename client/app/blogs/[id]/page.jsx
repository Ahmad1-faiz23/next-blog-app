import { ConnectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/Assets/assets";

export default async function Page({ params }) {

  await ConnectDB();

  const { id } = await params;

  const data = await BlogModel.findById(id).lean();

  if (!data) {
    notFound();
  }

  return (
    <div className="bg-[#f3f3f3] min-h-screen">

      {/* Navbar */}
      <div className="py-4 px-4 sm:px-8 md:px-16">
        <div className="flex justify-between items-center">

          <Link href="/">
            <Image
              src={assets.logo}
              width={120}
              height={40}
              alt="logo"
            />
          </Link>

          <button className="px-4 py-2 border border-black bg-white shadow-[-5px_5px_0px_#000] hover:translate-x-[3px] hover:-translate-y-[3px] hover:shadow-none transition">
            Get started →
          </button>

        </div>
      </div>

      {/* Blog Body */}
      <div className="px-5 md:px-12 lg:px-28 py-10">

        {/* Title */}
        <div className="text-center mt-24 mb-16">

          <h1 className="text-3xl sm:text-5xl font-semibold max-w-[700px] mx-auto leading-tight">
            {data.title}
          </h1>

          {/* Author Image */}
          <Image
            src={data.authorImg || "/author_img.png"}
            width={70}
            height={70}
            alt="author"
            className="mx-auto mt-6 border-4 border-white rounded-full"
          />

          <p className="mt-3 text-lg font-medium">
            {data.author}
          </p>

        </div>

        {/* Blog Image */}
        <div className="max-w-[900px] mx-auto mb-16">
          <img
            src={data.image}
            alt="blog"
            className="border-4 border-white w-full"
          />
        </div>

        {/* Blog Content */}
        <div className="max-w-[800px] mx-auto text-gray-800">

          <h2 className="text-[22px] font-semibold mb-4">
            Introduction:
          </h2>

          <p className="leading-7 mb-6">
            {data.description}
          </p>

          <h3 className="text-[18px] font-semibold mt-8 mb-3">
            Step 1: Self-Reflection and Goal Setting
          </h3>

          <p className="leading-7 mb-6">
            Before you can manage your lifestyle, you must have a clear
            understanding of what you want to achieve. Start by reflecting
            on your values, aspirations, and long-term goals.
          </p>

          <h3 className="text-[18px] font-semibold mt-8 mb-3">
            Step 2: Self-Reflection and Goal Setting
          </h3>

          <p className="leading-7 mb-6">
            Before you can manage your lifestyle, you must have a clear
            understanding of what you want to achieve. Start by reflecting
            on your values, aspirations, and long-term goals.
          </p>

          <h3 className="text-[18px] font-semibold mt-8 mb-3">
            Step 3: Self-Reflection and Goal Setting
          </h3>

          <p className="leading-7 mb-6">
            Before you can manage your lifestyle, you must have a clear
            understanding of what you want to achieve. Start by reflecting
            on your values, aspirations, and long-term goals.
          </p>

          <h3 className="text-[18px] font-semibold mt-8 mb-3">
            Conclusion:
          </h3>

          <p className="leading-7 mb-10">
            Managing your lifestyle is a journey that requires commitment
            and self-awareness. By following this step-by-step guide, you
            can take control of your life and create meaningful change.
          </p>

          {/* Social Share */}
          <div>
            <p className="font-semibold mb-4">
              Share this article on social media
            </p>

            <div className="flex gap-4">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.facebook_icon}
                  width={40}
                  height={40}
                  alt="facebook"
                  className="cursor-pointer hover:scale-110 transition"
                />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.twitter_icon}
                  width={40}
                  height={40}
                  alt="twitter"
                  className="cursor-pointer hover:scale-110 transition"
                />
              </a>

              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.googleplus_icon}
                  width={40}
                  height={40}
                  alt="google"
                  className="cursor-pointer hover:scale-110 transition"
                />
              </a>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}