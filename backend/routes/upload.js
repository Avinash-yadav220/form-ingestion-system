const express = require('express');
const multer = require('multer');
const path = require('path');
const Template = require('../models/Template');
const documentParser = require('../services/documentParser');
const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  ['.pdf', '.doc', '.docx'].includes(ext) ? cb(null, true) : cb(new Error('Invalid'));
}});
router.post('/', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file' });
    const ext = path.extname(req.file.originalname).toLowerCase();
    const formStructure = await documentParser.parseDocument(req.file.buffer, ext);
    const template = new Template({ name: path.basename(req.file.originalname, ext), originalFileName: req.file.originalname, fileType: ext, formStructure, fileBuffer: req.file.buffer });
    await template.save();
    res.status(201).json({ success: true, templateId: template._id, templateName: template.name, formStructure });
  } catch (error) { res.status(500).json({ error: error.message }); }
});
module.exports = router;