/*
  # Contact Messages Table Setup

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `subject` (text, required)
      - `message` (text, required)
      - `status` (text, default 'unread')
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `contact_messages` table
    - Add policy for public to insert contact form submissions
    - Add policy for public to read messages (can be restricted later)

  3. Performance
    - Add indexes for created_at and status columns
*/

-- Create contact_messages table if it doesn't exist
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'unread',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "Allow contact form submissions" ON contact_messages;
DROP POLICY IF EXISTS "Allow reading messages" ON contact_messages;

-- Create policy to allow anyone to insert contact messages (for the contact form)
CREATE POLICY "Allow contact form submissions" ON contact_messages
  FOR INSERT 
  TO public
  WITH CHECK (true);

-- Create policy to allow reading messages (you can modify this for admin access)
CREATE POLICY "Allow reading messages" ON contact_messages
  FOR SELECT 
  TO public
  USING (true);

-- Create indexes for better performance (with IF NOT EXISTS equivalent)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'contact_messages_created_at_idx'
  ) THEN
    CREATE INDEX contact_messages_created_at_idx ON contact_messages(created_at DESC);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'contact_messages_status_idx'
  ) THEN
    CREATE INDEX contact_messages_status_idx ON contact_messages(status);
  END IF;
END $$;