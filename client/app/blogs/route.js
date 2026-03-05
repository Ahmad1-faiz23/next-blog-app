import { NextResponse } from "next/server";
import { ConnectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  try {
    await ConnectDB();

    const { id } = params;

    // ✅ Invalid ObjectId check
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, msg: "Invalid Blog ID" },
        { status: 400 }
      );
    }

    const blog = await BlogModel.findById(id);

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

  } catch (error) {
    console.log("GET BLOG ERROR:", error);
    return NextResponse.json(
      { success: false, msg: "Server Error" },
      { status: 500 }
    );
  }
}