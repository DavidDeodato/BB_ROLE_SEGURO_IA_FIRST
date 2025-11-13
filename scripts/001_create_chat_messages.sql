-- Create chat_messages table for BB Rolê Seguro AI Assistant
CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries by session
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON public.chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON public.chat_messages(created_at DESC);

-- Enable RLS
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read messages (no auth required for this public assistant)
CREATE POLICY "Allow public to read messages" ON public.chat_messages FOR SELECT USING (true);

-- Allow anyone to insert messages
CREATE POLICY "Allow public to insert messages" ON public.chat_messages FOR INSERT WITH CHECK (true);
