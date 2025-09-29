// Email service using Supabase Edge Functions
import { supabase } from './supabase';

export const sendContactNotification = async (formData) => {
  try {
    console.log('📧 Attempting to send email notification...');
    
    // Call Supabase Edge Function for sending emails
    const { data, error } = await supabase.functions.invoke('send-contact-email', {
      body: {
        to: 'piyushkharapkar@gmail.com', // Your email
        subject: `New Contact Form Submission: ${formData.subject}`,
        name: formData.name,
        email: formData.email,
        message: formData.message,
        submittedAt: new Date().toISOString()
      }
    });

    if (error) {
      console.error('❌ Email service error:', error);
      return { success: false, error: error.message };
    }

    console.log('✅ Email notification sent successfully');
    return { success: true, data };
  } catch (error) {
    console.error('❌ Error sending email notification:', error);
    return { success: false, error: error.message };
  }
};

// Enhanced fallback email service
export const sendEmailFallback = async (formData) => {
  try {
    console.log('📧 Using email fallback (mailto)...');
    
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.subject}`);
    const body = encodeURIComponent(
      `Hi Piyush,\n\n` +
      `You received a new message from your portfolio contact form:\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `---\n` +
      `Submitted: ${new Date().toLocaleString()}\n` +
      `From: Portfolio Contact Form`
    );
    
    const mailtoLink = `mailto:piyush.kharapkar@gmail.com?subject=${subject}&body=${body}`;
    
    // Create a temporary link and click it
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('✅ Fallback email opened in default mail client');
    return { success: true };
  } catch (error) {
    console.error('❌ Fallback email error:', error);
    return { success: false, error: error.message };
  }
};

// Alternative: Simple notification service (browser notification)
export const showBrowserNotification = (formData) => {
  if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification('New Contact Form Submission!', {
          body: `From: ${formData.name} - ${formData.subject}`,
          icon: '/vite.svg'
        });
      }
    });
  }
};