const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// API Key validation middleware
const validateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ 
      success: false, 
      message: 'Unauthorized: Invalid API Key' 
    });
  }
  
  next();
};

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'running',
    message: 'Telegram Payment Backend API is running',
    timestamp: new Date().toISOString()
  });
});

// Telegram send endpoint - handles both photo and text messages
app.post('/telegram/send', validateApiKey, upload.single('photo'), async (req, res) => {
  try {
    const { chat_id, caption, text } = req.body;
    const photo = req.file;

    if (!chat_id) {
      return res.status(400).json({ 
        success: false, 
        message: 'chat_id is required' 
      });
    }

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    
    if (!BOT_TOKEN) {
      return res.status(500).json({ 
        success: false, 
        message: 'Bot token not configured' 
      });
    }

    let response;

    // If photo is provided, send as photo with caption
    if (photo) {
      const formData = new FormData();
      formData.append('chat_id', chat_id);
      formData.append('photo', photo.buffer, {
        filename: photo.originalname,
        contentType: photo.mimetype
      });
      
      if (caption) {
        formData.append('caption', caption);
        formData.append('parse_mode', 'HTML');
      }

      response = await axios.post(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`,
        formData,
        {
          headers: formData.getHeaders()
        }
      );
    } 
    // If only text is provided, send as text message
    else if (text) {
      response = await axios.post(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          chat_id: chat_id,
          text: text,
          parse_mode: 'HTML'
        }
      );
    } 
    else {
      return res.status(400).json({ 
        success: false, 
        message: 'Either photo or text must be provided' 
      });
    }

    // Check if Telegram API returned success
    if (response.data.ok) {
      res.json({ 
        success: true, 
        message: 'Message sent successfully',
        telegram_response: response.data
      });
    } else {
      res.status(400).json({ 
        success: false, 
        message: 'Failed to send message',
        error: response.data
      });
    }

  } catch (error) {
    console.error('Error sending message:', error.response?.data || error.message);
    
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error',
      error: error.response?.data?.description || error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Endpoint not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🔐 API Key authentication: ${process.env.API_KEY ? 'Enabled' : 'Disabled'}`);
  console.log(`🤖 Telegram Bot: ${process.env.TELEGRAM_BOT_TOKEN ? 'Configured' : 'Not configured'}`);
});