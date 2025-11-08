const mongoose = require('mongoose');
const fieldSchema = new mongoose.Schema({ id: String, label: String, type: { type: String, default: 'text' }, required: Boolean }, { _id: false });
const sectionSchema = new mongoose.Schema({ title: String, fields: [fieldSchema] }, { _id: false });
const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  originalFileName: String,
  fileType: String,
  formStructure: { title: String, sections: [sectionSchema], fields: [fieldSchema] },
  fileBuffer: Buffer,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Template', templateSchema);