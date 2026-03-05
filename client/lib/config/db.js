import mongoose from "mongoose";

export const ConnectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) {
      console.log("Already Connected");
      return;
    }

    await mongoose.connect(
      "mongodb+srv://faizblog:faiz1234@cluster0.4f9riri.mongodb.net/blogDB?retryWrites=true&w=majority"
    );

    console.log("DB Connected Successfully");

  } catch (error) {
    console.log("DB Error:", error.message);
  }
};