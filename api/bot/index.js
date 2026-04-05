require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');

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

// Vercel Serverless Function
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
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

      return res.status(200).json({ response: kasparResponse });

    } catch (error) {
      console.error('❌ Fehler:', error.message);
      return res.status(500).json({
        error: 'API Fehler',
        details: error.message
      });
    }
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'online',
      bot: 'Kaspar Hauser Bot',
      version: '1.0.0'
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
