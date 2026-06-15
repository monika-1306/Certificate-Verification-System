const express = require("express");
const router = express.Router();
const Certificate = require("../models/Certificate");

const multer = require("multer");
const XLSX = require("xlsx");

const upload = multer({ dest: "uploads/" });
const auth = require("../middleware/auth");

// Add Single Certificate
router.post("/add", async (req, res) => {
  try {
    const certificate = await Certificate.create(req.body);

    res.status(201).json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get All Certificates
router.get("/all", async (req, res) => {
  try {
    const certificates = await Certificate.find();
    res.json(certificates);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Search Certificate
router.get("/certificate/:id", async (req, res) => {
  try {
    const certificate = await Certificate.findOne({
      certificateId: req.params.id,
    });

    if (!certificate) {
      return res.status(404).json({
        message: "Certificate Not Found",
      });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Upload Excel File
router.post(
  "/upload",
  auth,
  upload.single("file"),
  async (req, res) => {
  try {
    const workbook = XLSX.readFile(req.file.path);

    const sheetName = workbook.SheetNames[0];

    const data = XLSX.utils.sheet_to_json(
      workbook.Sheets[sheetName]
    );

    let inserted = 0;
    let skipped = 0;

    for (const item of data) {
      const exists = await Certificate.findOne({
        certificateId: item.certificateId,
      });

      if (!exists) {
        await Certificate.create(item);
        inserted++;
      } else {
        skipped++;
      }
    }

    res.status(200).json({
      success: true,
      message: "Excel Uploaded Successfully",
      inserted,
      skipped,
    });
  } catch (error) {
    console.log("UPLOAD ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;