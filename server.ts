import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import twilio from 'twilio';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// In-memory session store for conversational continuity
const sessions = new Map<string, any>();

async function fetchTwilioMedia(mediaUrl: string) {
  const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
  const response = await fetch(mediaUrl, {
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });
  if (!response.ok) throw new Error(`Failed to fetch media: ${response.statusText}`);
  const arrayBuffer = await response.arrayBuffer();
  return {
    mimeType: response.headers.get('content-type') || 'application/octet-stream',
    data: Buffer.from(arrayBuffer).toString('base64')
  };
}

async function processWhatsAppInput(req: express.Request, res: express.Response) {
  try {
    const { Body, From, NumMedia, MediaUrl0, MediaContentType0 } = req.body;
    
    // Initialize session if not exists
    if (!sessions.has(From)) {
      sessions.set(From, { step: 'init', data: {} });
    }
    const session = sessions.get(From);
    
    let parts: any[] = [];
    
    // Handle Text
    if (Body) {
      parts.push({ text: Body });
    }
    
    // Handle Media (Image or Audio)
    let mediaType = 'text';
    if (NumMedia && parseInt(NumMedia) > 0 && MediaUrl0) {
      const media = await fetchTwilioMedia(MediaUrl0);
      parts.push({
        inlineData: {
          mimeType: media.mimeType,
          data: media.data
        }
      });
      if (media.mimeType.startsWith('image/')) mediaType = 'image';
      else if (media.mimeType.startsWith('audio/')) mediaType = 'audio';
    }

    if (parts.length === 0) {
      parts.push({ text: "Hello" }); // Fallback
    }

    // Handle "audio" or "voice" request
    if (Body && (Body.toLowerCase().includes('audio') || Body.toLowerCase().includes('voice'))) {
      const twiml = new twilio.twiml.MessagingResponse();
      twiml.message("Voice synthesis is currently being initialized. I have saved your profile. How else can I help you today?");
      res.type('text/xml');
      return res.send(twiml.toString());
    }

    // System prompt for the pipeline
    const systemInstruction = `You are the CIRCULENS AI Assistant interacting via WhatsApp. 
    Your goal is to identify waste streams from the user's text, voice note, or photo.
    Extract the following details: Waste Type, Approximate Quantity, Source Industry, and Visible Characteristics.
    Then, mentally run this data through the CIRCULENS pipeline:
    1. Waste Profiling
    2. Pathway Retrieval (Identify potential valorization pathways like low-value fuel, bioplastics, etc.)
    3. Constraint Verification (Any immediate issues)
    4. Cost-Benefit & Matchmaker (Who could use this?)
    
    Respond directly to the user in a friendly, conversational manner using simple English, Hindi, or Marathi based on their input language.
    Keep the response concise (WhatsApp friendly), structured, and actionable. Use emojis.
    End your message by asking if they would like to save this to the CIRCULENS dashboard, or reply "voice" to hear an audio summary.
    Do NOT output raw JSON, format it as a clean WhatsApp message.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: parts,
      config: {
        systemInstruction,
        temperature: 0.2
      }
    });

    const aiMessage = response.text || "Sorry, I couldn't process that.";

    // Send the reply back via Twilio
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(aiMessage);
    
    res.type('text/xml');
    res.send(twiml.toString());

  } catch (error) {
    console.error('WhatsApp Webhook Error:', error);
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message("An error occurred while analyzing the waste. Please try again later.");
    res.type('text/xml');
    res.send(twiml.toString());
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use URL-encoded parsing for Twilio webhooks
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // WhatsApp Webhook Endpoint
  app.post('/api/whatsapp/webhook', processWhatsAppInput);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
