const express = require('express');
const CompletedForm = require('../models/CompletedForm');
const router = express.Router();
router.post('/templates/:id/fill', async (req, res) => {
  try {
    const { templateName, formData } = req.body;
    const completedForm = new CompletedForm({ templateId: req.params.id, templateName, formData, submittedAt: new Date() });
    await completedForm.save();
    res.status(201).json({ success: true, submissionId: completedForm._id });
  } catch (error) { res.status(500).json({ error: error.message }); }
});
router.get('/completed', async (req, res) => {
  try {
    const forms = await CompletedForm.find().sort({ submittedAt: -1 });
    res.json({ success: true, forms });
  } catch (error) { res.status(500).json({ error: error.message }); }
});
module.exports = router;