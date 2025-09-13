import { Schema, model } from "mongoose";
import { INotice } from "../types/notice.types";

const NoticeItemSchema = new Schema(
  {
    id: {
      type: Schema.Types.ObjectId,
      auto: true,
    },
    title: {
      type: String,
      required: [true, "Notice item title is required"],
      trim: true,
      maxlength: [200, "Notice item title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Notice item description is required"],
      trim: true,
      maxlength: [
        1000,
        "Notice item description cannot exceed 1000 characters",
      ],
    },
    image: {
      type: String,
      validate: {
        validator: function (v: string) {
          if (!v) return true; // allow empty values
          return /^https?:\/\/[\w\-]+(\.[\w\-]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?$/.test(
            v
          );
        },
        message: "Please provide a valid URL for image",
      },
    },
  },
  { _id: false } // 🔥 disables default _id for subdocs
);

const NoticeSchema = new Schema<INotice>(
  {
    enable: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    notices: {
      type: [NoticeItemSchema],
      default: [],
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// 🔍 Add indexes
NoticeSchema.index({ enable: 1 });
NoticeSchema.index({ createdAt: -1 });

// 📌 Virtual "id" field for the main Notice
NoticeSchema.virtual("id").get(function () {
  return (this as any)._id.toHexString();
});

export default model<INotice>("Notice", NoticeSchema);
