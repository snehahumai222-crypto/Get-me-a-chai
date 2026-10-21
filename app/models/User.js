import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String },
  emailVerified: { type: Date },
  image: { type: String }
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
