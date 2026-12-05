const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  input: { type: String, required: true },
  isCom: { type: Boolean, required: true },

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);




//collection yegane  aakanam