const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/form-ingestion';
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => { console.error('❌ MongoDB error:', err); process.exit(1); });
const uploadRoutes = require('./routes/upload');
const templateRoutes = require('./routes/templates');
const formRoutes = require('./routes/forms');
app.get('/', (req, res) => res.json({ message: 'Form Ingestion API' }));
app.use('/api/upload', uploadRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api', formRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));