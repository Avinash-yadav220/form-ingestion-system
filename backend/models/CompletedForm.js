const mongoose = require('mongoose');
const completedFormSchema = new mongoose.Schema({
  templateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Template' },
  templateName: String,
  formData: mongoose.Schema.Types.Mixed,
  submittedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('CompletedForm', completedFormSchema);