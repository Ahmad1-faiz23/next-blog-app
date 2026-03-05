import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";

const Sidebar = () => {
  return (
    <div className="flex flex-col bg-slate-100 min-h-screen">

      {/* Logo */}
      <div className="px-2 sm:pl-14 py-3 border border-black">
        <Image src={assets.logo} width={120} alt="" />
      </div>

      {/* Sidebar Body */}
      <div className="w-28 sm:w-80 h-[100vh] relative py-12 border-r border-black">

        <div className="w-[50%] sm:w-[80%] absolute right-0 flex flex-col gap-6">

          {/* Add Product */}
          <Link
            href="/admin/addProduct"
            className="flex items-center gap-3 border border-black font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_black]"
          >
            <Image src={assets.add_icon} width={28} alt="" />
            <p className="hidden sm:block">Add Blogs</p>
          </Link>

          {/* Blog List */}
          <Link
            href="/admin/blogList"
            className="flex items-center gap-3 border border-black font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_black]"
          >
            <Image src={assets.blog_icon} width={28} alt="" />
            <p className="hidden sm:block">Blog List</p>
          </Link>

          {/* Subscriptions */}
          <Link
            href="/admin/subscriptions"
            className="flex items-center gap-3 border border-black font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_black]"
          >
            <Image src={assets.email_icon} width={28} alt="" />
            <p className="hidden sm:block">Subscriptions</p>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Sidebar;