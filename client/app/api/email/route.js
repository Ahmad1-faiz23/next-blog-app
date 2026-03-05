import { ConnectDB } from "@/lib/config/db";
import EmailModel from "@/lib/models/EmailModel";
import { NextResponse } from "next/server";

const LoadDB = async () => {
  await ConnectDB();
};

LoadDB();


// ================= GET EMAILS =================

export async function GET() {

  try {

    const emails = await EmailModel.find({}).sort({ date: -1 });

    return NextResponse.json({
      success: true,
      emails
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      msg: "Error Fetching Emails"
    });

  }

}



// ================= ADD EMAIL =================

export async function POST(request) {

  try {

    const formData = await request.formData();

    const emailData = {
      email: formData.get("email")
    };

    await EmailModel.create(emailData);

    return NextResponse.json({
      success: true,
      msg: "Email Subscribed"
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      msg: "Error Subscribing Email"
    });

  }

}



// ================= DELETE EMAIL =================

export async function DELETE(request) {

  try {

    const id = request.nextUrl.searchParams.get("id");

    await EmailModel.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      msg: "Email Deleted"
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
      msg: "Error Deleting Email"
    });

  }

}