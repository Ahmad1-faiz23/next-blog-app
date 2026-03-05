import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="flex justify-around flex-col gap-4 sm:gap-0 sm:flex-row bg-black text-white py-6 px-5 sm:px-16 items-center">

      {/* Logo */}
      <Image
        src={assets.logo_light}
        alt="logo"
        width={120}
        height={40}
      />

      {/* Copyright */}
      <p className="text-sm text-white text-center">
        All rights reserved © Blogger
      </p>

      {/* Social Icons */}
      <div className="flex gap-4">

        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={assets.facebook_icon}
            alt="facebook"
            width={35}
            height={35}
            className="hover:scale-110 transition"
          />
        </a>

        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={assets.twitter_icon}
            alt="twitter"
            width={35}
            height={35}
            className="hover:scale-110 transition"
          />
        </a>

        <a
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={assets.googleplus_icon}
            alt="google"
            width={35}
            height={35}
            className="hover:scale-110 transition"
          />
        </a>

      </div>

    </div>
  );
};

export default Footer;