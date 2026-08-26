import mongoose from "mongoose";

const similaritySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    inputTitle: {
      type: String,
      required: true,
    },

    topMatches: [
      {
        title: String,
        similarity: Number,
        documentId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Document",
        },
      },
    ],

    checkedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Similarity", similaritySchema);