const express = require('express');
const multer = require('multer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// OCR endpoint
app.post('/api/ocr', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    
    // For now, return mock data
    // Replace this with your actual OCR processing
    const mockOcrResult = {
      amount: -25.50,
      description: "Coffee Shop Purchase",
      date: new Date().toISOString().split('T')[0],
      category: "Food",
      confidence: 0.95
    };

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    res.json(mockOcrResult);

  } catch (error) {
    console.error('OCR processing error:', error);
    res.status(500).json({ 
      error: 'OCR processing failed',
      message: error.message 
    });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'OCR API Server is running!' });
});

app.listen(port, () => {
  
});
