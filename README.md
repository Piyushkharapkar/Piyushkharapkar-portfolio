# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Supabase Setup Instructions

This portfolio uses Supabase for the contact form backend. Follow these steps to set it up:

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be ready (2-3 minutes)

### 2. Get Your Credentials
1. Go to Project Settings → API
2. Copy your `Project URL` and `anon public` key
3. Update `.env.local` with your credentials:
   ```
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 3. Create Database Table
Run this SQL in your Supabase SQL Editor:

```sql
-- Create contact_messages table
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts (for contact form)
CREATE POLICY "Allow contact form submissions" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Create policy to allow reads (for admin - you can modify this later)
CREATE POLICY "Allow reading messages" ON contact_messages
  FOR SELECT USING (true);
```

### 4. Deploy Edge Function (Optional)
The email notification feature uses Supabase Edge Functions. To deploy:

1. Install Supabase CLI
2. Login: `supabase login`
3. Link project: `supabase link --project-ref your-project-ref`
4. Deploy function: `supabase functions deploy send-contact-email`

### 5. Test Your Setup
1. Start your development server: `npm run dev`
2. Fill out the contact form
3. Check your Supabase dashboard → Table Editor → contact_messages
4. You should see your test message there!

## Features Added
- ✅ Contact form with database storage
- ✅ Email notifications (Edge Function)
- ✅ Form validation and error handling
- ✅ Success/error status messages
- ✅ Fallback email service (mailto)
- ✅ Admin-ready message management

## Next Steps
- Set up email service (Resend, SendGrid, etc.)
- Add admin panel to view messages
- Add message status tracking
- Implement email templates