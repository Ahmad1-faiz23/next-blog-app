import { assets } from "@/Assets/assets";
import Sidebar from "@/Components/AdminComponents/Sidebar";
import Image from "next/image";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Layout({ children }) {
  return (
    <>
      <div className="flex min-h-screen">

        {/* Toast Global */}
        <ToastContainer theme="dark" />

        {/* Sidebar */}
        <Sidebar />

        {/* Right Section */}
        <div className="flex flex-col w-full">

          {/* Top Header */}
          <div className="flex items-center justify-between w-full py-3 px-6 border-b border-black">
            <h3 className="font-medium text-lg">Admin Panel</h3>
            <Image
              src={assets.profile_icon}
              width={40}
              height={40}
              alt=""
            />
          </div>

          {/* Page Content */}
          <div className="p-6">
            {children}
          </div>

        </div>

      </div>
    </>
  );
}