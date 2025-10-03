const mongoose = require("mongoose");
const { Schema } = mongoose;

const taskSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true // removes extra spaces
  },
    workTask: {
    type: String,
    default: false
  },
  author:{
    type: Schema.Types.ObjectId,
    ref:"User",
    required:true
  },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
