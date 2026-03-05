import { NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { ConnectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";

let isConnected = false;

// DB Loader
const LoadDB = async () => {
  if (!isConnected) {
    await ConnectDB();
    isConnected = true;
    console.log("DB Connected");
  }
};


// ================= GET (ALL + SINGLE BLOG) =================
export async function GET(request) {
  try {
    await LoadDB();

    const { searchParams } = new URL(request.url);
    const blogId = searchParams.get("id");

    if (blogId) {
      const blog = await BlogModel.findById(blogId);

      if (!blog) {
        return NextResponse.json(
          { success: false, msg: "Blog Not Found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        blog,
      });
    }

    const blogs = await BlogModel.find({}).sort({ date: -1 });

    return NextResponse.json({
      success: true,
      blogs,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, msg: "Error Fetching Blogs" },
      { status: 500 }
    );
  }
}



// ================= POST (ADD BLOG) =================
export async function POST(request) {
  try {
    await LoadDB();

    const formData = await request.formData();
    const timestamp = Date.now();

    const image = formData.get("image");

    const uploadDir = path.join(process.cwd(), "public/uploads");
    await mkdir(uploadDir, { recursive: true });

    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);

    const fileName = `${timestamp}_${image.name}`;
    const filePath = path.join(uploadDir, fileName);

    await writeFile(filePath, buffer);

    const imgUrl = `/uploads/${fileName}`;

    await BlogModel.create({
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      authorImg: formData.get("authorImg"),
      image: imgUrl,
      date: Date.now(),
    });

    console.log("Blog Saved");

    return NextResponse.json({
      success: true,
      msg: "Blog Added",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, msg: "Error Adding Blog" },
      { status: 500 }
    );
  }
}



// ================= DELETE BLOG =================
export async function DELETE(request) {
  try {
    await LoadDB();

    const id = request.nextUrl.searchParams.get("id");

    const blog = await BlogModel.findById(id);

    // delete image from public folder
    await unlink("./public" + blog.image);

    await BlogModel.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      msg: "Blog Deleted",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, msg: "Error Deleting Blog" },
      { status: 500 }
    );
  }
}