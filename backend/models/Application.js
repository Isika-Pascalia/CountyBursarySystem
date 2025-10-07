const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref:"User" },
  name: String,
  school: String,
  course: String,
  requestedAmount: Number,
  documents: [String],
  status: { type: String, enum:["pending","approved","rejected"], default:"pending" }
},{ timestamps:true });

module.exports = mongoose.model("Application", applicationSchema);
