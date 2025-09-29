import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { to, subject, name, email, message, submittedAt } = await req.json()

    // Get Resend API key from environment variables
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    
    if (!RESEND_API_KEY) {
      console.log('⚠️ RESEND_API_KEY not found - email will not be sent')
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Email service not configured',
          note: 'Please add RESEND_API_KEY to your Supabase project secrets'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        },
      )
    }

    // Email template
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Contact Form Submission</title>
          <style>
            body { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
              line-height: 1.6; 
              color: #333; 
              margin: 0; 
              padding: 0; 
              background-color: #f8fafc;
            }
            .container { 
              max-width: 600px; 
              margin: 20px auto; 
              background: white;
              border-radius: 12px;
              overflow: hidden;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
            .header { 
              background: linear-gradient(135deg, #7c3aed, #10b981); 
              color: white; 
              padding: 30px 20px; 
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: 600;
            }
            .header p {
              margin: 8px 0 0 0;
              opacity: 0.9;
              font-size: 16px;
            }
            .content { 
              padding: 30px 20px; 
            }
            .field { 
              margin-bottom: 20px; 
            }
            .label { 
              font-weight: 600; 
              color: #374151; 
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 8px;
              display: block;
            }
            .value { 
              padding: 15px; 
              background: #f8fafc; 
              border-radius: 8px; 
              border-left: 4px solid #7c3aed;
              font-size: 16px;
              line-height: 1.5;
            }
            .message-value {
              white-space: pre-wrap;
              min-height: 60px;
            }
            .footer { 
              margin-top: 30px; 
              padding-top: 20px; 
              border-top: 1px solid #e5e7eb; 
              font-size: 14px; 
              color: #6b7280;
              text-align: center;
            }
            .reply-button {
              display: inline-block;
              background: linear-gradient(135deg, #7c3aed, #10b981);
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 8px;
              font-weight: 600;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 New Contact Form Submission</h1>
              <p>Someone reached out through your portfolio!</p>
            </div>
            <div class="content">
              <div class="field">
                <span class="label">👤 Name</span>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <span class="label">📧 Email</span>
                <div class="value">${email}</div>
              </div>
              <div class="field">
                <span class="label">📝 Subject</span>
                <div class="value">${subject}</div>
              </div>
              <div class="field">
                <span class="label">💬 Message</span>
                <div class="value message-value">${message}</div>
              </div>
              
              <div style="text-align: center;">
                <a href="mailto:${email}?subject=Re: ${subject}" class="reply-button">
                  Reply to ${name}
                </a>
              </div>
              
              <div class="footer">
                <p>📅 Submitted: ${new Date(submittedAt).toLocaleString()}</p>
                <p>This email was sent from your portfolio contact form at piyushkharapkar.com</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `

    // Send email using Resend API
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <noreply@yourdomain.com>', // You'll need to verify your domain
        to: [to],
        subject: `🚀 ${subject}`,
        html: emailHtml,
        reply_to: email, // So you can reply directly to the sender
      }),
    })

    const emailResult = await emailResponse.json()

    if (!emailResponse.ok) {
      console.error('Resend API error:', emailResult)
      throw new Error(`Email service error: ${emailResult.message || 'Unknown error'}`)
    }

    console.log('✅ Email sent successfully:', emailResult.id)

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email notification sent successfully',
        emailId: emailResult.id
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('❌ Error in send-contact-email function:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        note: 'Check function logs for more details'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})