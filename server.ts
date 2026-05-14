import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Booking Confirmation API
  app.post('/api/bookings/confirm', async (req, res) => {
    const { guestName, guestEmail, guestPhone, id, roomType, checkIn, checkOut, totalAmount } = req.body;
    
    const brevoKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName = process.env.BREVO_SENDER_NAME || 'LuxeStay Hotel';

    console.log(`[BOOKING LOG] Processing confirmation for ${id}`);

    if (brevoKey) {
      if (!senderEmail) {
        console.error('[BREVO ERROR] BREVO_SENDER_EMAIL is not configured. Brevo requires a verified sender email.');
        // If senderEmail is missing, the API call will likely fail, but let's try to return a better message.
      }
      try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'api-key': brevoKey,
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            sender: { name: senderName, email: senderEmail || 'noreply@luxestay.com' },
            to: [{ email: guestEmail, name: guestName }],
            subject: `Reservation Confirmed: ${id} - LuxeStay Hotel`,
            htmlContent: `
              <!DOCTYPE html>
              <html>
              <head>
                <style>
                  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;600&display=swap');
                </style>
              </head>
              <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: 'Inter', -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial, sans-serif;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 20px;">
                  <tr>
                    <td align="center">
                      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);">
                        
                        <!-- Header Image -->
                        <tr>
                          <td>
                            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200" alt="LuxeStay" width="600" style="width: 100%; height: 300px; object-fit: cover; display: block;">
                          </td>
                        </tr>

                        <!-- Content Body -->
                        <tr>
                          <td style="padding: 48px 40px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                              <tr>
                                <td>
                                  <h1 style="font-family: 'Playfair Display', serif; font-size: 32px; color: #0f172a; margin: 0 0 16px 0; font-weight: 700; line-height: 1.2;">Your escape is confirmed.</h1>
                                  <p style="font-size: 16px; color: #475569; line-height: 1.6; margin: 0 0 32px 0;">Dear ${guestName}, we are delighted to confirm your upcoming stay at LuxeStay. Your sanctuary of luxury and peace awaits your arrival.</p>
                                </td>
                              </tr>

                              <!-- Booking Summary Card -->
                              <tr>
                                <td style="background-color: #0f172a; border-radius: 20px; padding: 32px; color: #ffffff;">
                                  <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                    <tr>
                                      <td colspan="2" style="padding-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; font-weight: 700; margin: 0 0 8px 0;">Reservation Number</p>
                                        <p style="font-size: 24px; font-weight: 600; margin: 0;">${id}</p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td style="padding-top: 24px; width: 50%;">
                                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; font-weight: 700; margin: 0 0 4px 0;">Check In</p>
                                        <p style="font-size: 16px; font-weight: 400; margin: 0;">${new Date(checkIn).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                      </td>
                                      <td style="padding-top: 24px; width: 50%;">
                                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; font-weight: 700; margin: 0 0 4px 0;">Check Out</p>
                                        <p style="font-size: 16px; font-weight: 400; margin: 0;">${new Date(checkOut).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td colspan="2" style="padding-top: 24px;">
                                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; font-weight: 700; margin: 0 0 4px 0;">Accomodation</p>
                                        <p style="font-size: 18px; font-weight: 600; margin: 0;">${roomType}</p>
                                      </td>
                                    </tr>
                                  </table>
                                </td>
                              </tr>

                              <!-- Total Section -->
                              <tr>
                                <td style="padding: 32px 0; text-align: center;">
                                  <p style="font-size: 14px; color: #64748b; margin: 0;">Total Experience Value</p>
                                  <p style="font-size: 36px; font-weight: 700; color: #0f172a; margin: 8px 0 0 0;">$${totalAmount}</p>
                                </td>
                              </tr>

                              <!-- CTA -->
                              <tr>
                                <td align="center">
                                  <a href="${process.env.APP_URL}" style="display: inline-block; padding: 18px 36px; background-color: #0f172a; color: #ffffff; text-decoration: none; border-radius: 14px; font-weight: 600; font-size: 16px; transition: background-color 0.2s;">Manage Reservation</a>
                                </td>
                              </tr>

                              <!-- Footer Info -->
                              <tr>
                                <td style="padding-top: 48px; border-top: 1px solid #f1f5f9; margin-top: 48px;">
                                  <p style="font-size: 14px; font-weight: 600; color: #0f172a; margin: 0 0 8px 0;">Need anything else?</p>
                                  <p style="font-size: 13px; color: #64748b; line-height: 1.6; margin: 0;">Our concierge team is available 24/7. Simply reply to this email or call us at <strong>+62 361 123 4567</strong>.</p>
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>

                        <!-- Legal Footer -->
                        <tr>
                          <td style="background-color: #f1f5f9; padding: 32px 40px; text-align: center;">
                            <p style="font-size: 12px; color: #94a3b8; line-height: 1.5; margin: 0;">
                              Luxestay Hotel & Residences<br>
                              Jl. Pantai Kedonganan No. 888, Kuta, Bali<br>
                              © 2024 LuxeStay Excellence. All rights reserved.
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </body>
              </html>
            `
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('[BREVO ERROR]', errorData);
          return res.status(500).json({ 
            success: false, 
            message: 'Brevo API error', 
            details: errorData 
          });
        } else {
          console.log(`[BREVO SUCCESS] Email sent to ${guestEmail} for booking ${id}`);
        }
      } catch (error) {
        console.error('[BREVO FETCH ERROR]', error);
        return res.status(500).json({ 
          success: false, 
          message: 'Internal server error during email dispatch',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    } else {
      console.warn('[BREVO WARNING] No BREVO_API_KEY found in environment. Falling back to simulation.');
      console.log(`[SIMULATED EMAIL SENT] To: ${guestEmail}, Subject: Booking Confirmed ${id}`);
    }

    console.log(`[SIMULATED SMS SENT] To: ${guestPhone}, Msg: Hi ${guestName}, your ${roomType} booking ${id} is confirmed!`);
    
    return res.json({ 
      success: true, 
      message: 'Confirmation process completed successfully',
      sentTo: { email: guestEmail, phone: guestPhone },
      provider: brevoKey ? 'Brevo' : 'Simulated'
    });
  });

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
