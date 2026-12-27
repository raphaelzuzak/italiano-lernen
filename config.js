// Konfiguration
const CONFIG = {
  // Modus: 'local' oder 'cloud'
  mode: 'cloud',

  // Lokal (Ollama)
  ollamaUrl: 'http://localhost:11434/api/generate',
  ollamaModel: 'llama3.1',

  // Cloud (OpenAI-kompatibel, z.B. Grok / OpenAI / andere)
  cloudUrl: 'https://api.x.ai/v1/chat/completions', // oder andere OpenAI-kompatible URL
  cloudModel: 'grok-beta', // oder 'grok-2', 'gpt-4o-mini' etc.
  cloudApiKey: '', // Hier deinen Key eintragen (nur lokal im Browser speichern!)

  // Supabase (optional)
  supabaseUrl: '',
  supabaseKey: ''
};
