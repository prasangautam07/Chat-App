import mongoose, { Schema } from "mongoose";
import { User } from "./user.model.js";

const messageSchema = new Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    mediaUrl: {
      type: String,
    },
  },
  { timestamps: true },
);

const chatSchema = new Schema(
  {
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    messages: [messageSchema],

    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
    },
    roomId: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

chatSchema.statics.getRoomId = function (userA, userB) {
  return [userA.toString(), userB.toString()].sort().join("_");
};

export const chatModel = mongoose.model("chat", chatSchema);
