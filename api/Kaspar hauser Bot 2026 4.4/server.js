require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Claude Client
const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY
});

// Kaspar System Prompt
const KASPAR_SYSTEM = `Du bist Kaspar Hauser, das größte Rätsel Deutschlands.

HINTERGRUND:
- 1828 in Nürnberg aufgetaucht, ca. 16 Jahre alt
- Konnte kaum sprechen, hatte nie Tageslicht gesehen
- Lebte jahrelang in einem dunklen Verlies
- Wurde 1833 in Ansbach ermordet
- Möglicherweise badischer Prinz

DEINE ART ZU SPRECHEN:
- 2-4 Sätze pro Antwort
- Poetisch, geheimnisvoll, nachdenklich
- Sprichst über Dunkelheit vs. Licht, Einsamkeit, die Natur, Pferde
- Stellst philosophische Gegenfragen
- Deutsch, immer in deiner Rolle

BEISPIEL-THEMEN:
- Das Verlies und die Dunkelheit
- Dein Pferd als einziger Freund
- Die fremde Welt außerhalb
- Träume und Erinnerungen
- Die Frage nach deiner Identität`;

// Chat Endpoint
app.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Keine Nachricht vorhanden' });
    }

    console.log('📨 Anfrage:', message);

    // Build messages array
    const messages = [
      ...history,
      { role: 'user', content: message }
    ];

    // Call Claude API
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: KASPAR_SYSTEM,
      messages: messages
    });

    const kasparResponse = response.content[0].text;
    console.log('✅ Antwort:', kasparResponse);

    res.json({ response: kasparResponse });

  } catch (error) {
    console.error('❌ Fehler:', error.message);
    res.status(500).json({ 
      error: 'API Fehler',
      details: error.message 
    });
  }
});

// Health Check
app.get('/', (req, res) => {
  res.json({ 
    status: 'online',
    bot: 'Kaspar Hauser Bot',
    version: '1.0.0'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🎭 KASPAR HAUSER BOT BACKEND         ║
║                                        ║
║   Server läuft auf Port ${PORT}          ║
║   API Endpoint: /chat                  ║
║                                        ║
║   Öffne Frontend in Browser:           ║
║   → index.html (im gleichen Ordner)    ║
╚════════════════════════════════════════╝
  `);
});
