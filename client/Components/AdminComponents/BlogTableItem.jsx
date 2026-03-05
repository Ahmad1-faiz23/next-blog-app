import Image from "next/image";
import React from "react";
import { assets } from "@/Assets/assets";

const BlogTableItem = ({ mongoId, title, author, authorImg, date, deleteBlog }) => {

  const BlogDate = new Date(date);

  return (
    <tr className="bg-white border-b">

      {/* Author */}
      <th
        scope="row"
        className="items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900"
      >
        <Image
          width={40}
          height={40}
          src={authorImg ? authorImg : assets.profile_icon}
          alt="author"
          className="rounded-full"
        />
        <p>{author ? author : "No author"}</p>
      </th>

      {/* Title */}
      <td className="px-6 py-4">
        {title ? title : "No title"}
      </td>

      {/* Date */}
      <td className="px-6 py-4">
        {BlogDate.toDateString()}
      </td>

      {/* Delete */}
      <td
        onClick={() => deleteBlog(mongoId)}
        className="px-6 py-4 cursor-pointer text-red-500"
      >
        x
      </td>

    </tr>
  );
};

export default BlogTableItem;