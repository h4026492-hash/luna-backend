const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(bodyParser.json());

app.post('/create-user', (req, res) => {
  const user_id = uuidv4();
  res.json({ user_id });
});

app.post('/chat', (req, res) => {
  const { user_id, message } = req.body;
  if (!user_id) return res.status(400).json({ error: 'user_id required' });

  // Simple echo logic for now
  const reply = `Echo: ${message}`;
  res.json({ reply });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Luna backend running on port ${port}`));
