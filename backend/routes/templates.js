const express = require('express');
const Template = require('../models/Template');
const router = express.Router();
router.get('/', async (req, res) => {
  try {
    const templates = await Template.find().select('-fileBuffer').sort({ createdAt: -1 });
    res.json({ success: true, templates });
  } catch (error) { res.status(500).json({ error: error.message }); }
});
router.get('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id).select('-fileBuffer');
    if (!template) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, template });
  } catch (error) { res.status(500).json({ error: error.message }); }
});
module.exports = router;