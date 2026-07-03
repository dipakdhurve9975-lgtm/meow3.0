import mongoose from "mongoose";

const userschema = mongoose.Schema({
  email: { type: String, required: true },
  firebaseUid: { type: String, index: true, unique: true, sparse: true },
  name: { type: String },
  channelname: { type: String },
  description: { type: String },
  image: { type: String },
  likedVideos: [{ type: mongoose.Schema.Types.ObjectId, ref: "videofiles" }],
  watchLater: [{ type: mongoose.Schema.Types.ObjectId, ref: "videofiles" }],
  history: [{ type: mongoose.Schema.Types.ObjectId, ref: "videofiles" }],
  subscribedChannels: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
  subscribers: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
  joinedon: { type: Date, default: Date.now },
});

export default mongoose.models.user || mongoose.model("user", userschema);
