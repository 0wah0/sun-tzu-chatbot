const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load dialogue JSON
const dialoguePath = path.join(__dirname, 'dialogue.json');
const dialogue = JSON.parse(fs.readFileSync(dialoguePath, 'utf8'));

// AI fallback (mocked, no API key needed)
async function aiFallback(userMessage) {
  return `When faced with matters such as "${userMessage}", the wise assess the situation carefully before acting.`;
}

// Determine response
async function findResponse(message) {
  const text = message.toLowerCase();

  for (const node of dialogue.nodes) {
    if (node.keywords.some(k => text.includes(k))) {
      return node.response;
    }
  }

  return await aiFallback(message);
}

// API endpoint
app.post('/api/message', async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage || userMessage.trim() === '') {
    return res.status(400).json({ reply: 'Speak clearly, so strategy may form.' });
  }

  const reply = await findResponse(userMessage);
  res.json({ reply });
});

// Start server
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
