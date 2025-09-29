import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Key exists:', !!supabaseAnonKey);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase credentials missing!');
  console.log('Please check your .env file has:');
  console.log('VITE_SUPABASE_URL=your_project_url');
  console.log('VITE_SUPABASE_ANON_KEY=your_anon_key');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

// Test connection
export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('contact_messages').select('count', { count: 'exact', head: true });
    if (error) {
      console.error('❌ Supabase connection failed:', error);
      return false;
    }
    console.log('✅ Supabase connected successfully');
    return true;
  } catch (error) {
    console.error('❌ Connection test failed:', error);
    return false;
  }
};

// Contact form submission with better error handling
export const submitContactForm = async (formData) => {
  try {
    console.log('📤 Submitting form data:', formData);
    
    // Test connection first
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          created_at: new Date().toISOString(),
          status: 'unread'
        }
      ])
      .select();

    if (error) {
      console.error('❌ Supabase insert error:', error);
      throw error;
    }

    console.log('✅ Form submitted successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Error submitting contact form:', error);
    return { success: false, error: error.message };
  }
};

// Get all contact messages (for admin use)
export const getContactMessages = async () => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching messages:', error);
    return { success: false, error: error.message };
  }
};

// Mark message as read
export const markMessageAsRead = async (messageId) => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .update({ status: 'read' })
      .eq('id', messageId)
      .select();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error updating message status:', error);
    return { success: false, error: error.message };
  }
};