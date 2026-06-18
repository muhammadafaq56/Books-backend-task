const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"]
    },
    author: {
      type: String,
      required: [true, "Author is required"]
    },
    price: {
      type: Number,
      required: [true, "Price is required"]
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true
    },
    publishedDate: {
      type: Date,
      required: [true, "Published Date is required"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Book", bookSchema);