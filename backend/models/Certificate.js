const mongoose = require("mongoose");

const CertificateSchema = new mongoose.Schema({
  certificateId: {
    type: String,
    required: true,
    unique: true
  },
  studentName: {
    type: String,
    required: true
  },
  domain: {
    type: String,
    required: true
  },
  startDate: String,
  endDate: String
});

module.exports = mongoose.model("Certificate", CertificateSchema);