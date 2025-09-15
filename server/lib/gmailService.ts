// Gmail API service for appointment notifications
import { google } from 'googleapis';
import nodemailer from 'nodemailer';

interface BookingData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  location: string;
  preferredTimes: string;
  serviceNeeded: string;
}

// Create Gmail API client
const createGmailTransporter = async () => {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    'https://developers.google.com/oauthplayground' // Redirect URL
  );

  oauth2Client.setCredentials({
    refresh_token: process.env.GMAIL_REFRESH_TOKEN
  });

  const accessToken = await oauth2Client.getAccessToken();

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      type: 'OAuth2',
      user: process.env.GMAIL_USER || 'focusedtechcoach@gmail.com',
      clientId: process.env.GMAIL_CLIENT_ID,
      clientSecret: process.env.GMAIL_CLIENT_SECRET,
      refreshToken: process.env.GMAIL_REFRESH_TOKEN,
      accessToken: accessToken.token,
    },
  });

  return transporter;
};

export async function sendBookingNotificationGmail(
  bookingData: BookingData,
  businessEmail: string = 'focusedtechcoach@gmail.com'
): Promise<boolean> {
  try {
    const transporter = await createGmailTransporter();
    
    const subject = `New ${bookingData.serviceType === 'zoom' ? 'Zoom' : 'In-Home'} Appointment Request - ${bookingData.name}`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px;">
          🗓️ New Appointment Request
        </h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">👤 Customer Information</h3>
          <p><strong>Name:</strong> ${bookingData.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${bookingData.email}" style="color: #1e40af;">${bookingData.email}</a></p>
          <p><strong>Phone:</strong> <a href="tel:${bookingData.phone}" style="color: #1e40af;">${bookingData.phone}</a></p>
        </div>
        
        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">🔧 Service Details</h3>
          <p><strong>Service Type:</strong> ${bookingData.serviceType === 'zoom' ? '💻 Zoom Session' : '🏠 In-Home Visit'}</p>
          <p><strong>Location:</strong> ${bookingData.location}</p>
          <p><strong>Preferred Times:</strong> ${bookingData.preferredTimes}</p>
        </div>
        
        <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">💭 What They Need Help With</h3>
          <p style="font-style: italic;">"${bookingData.serviceNeeded}"</p>
        </div>
        
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin-top: 30px;">
          <p style="margin: 0; font-size: 14px; color: #6b7280;">
            <strong>📞 Next Steps:</strong> Reply to this email or call ${bookingData.phone} to confirm the appointment.
          </p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding: 20px; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px; margin: 0;">
            Sent from FocusedTech Coaching Website | focusedcoaching.replit.app
          </p>
        </div>
      </div>
    `;

    const textContent = `
🗓️ NEW APPOINTMENT REQUEST

👤 Customer Information:
- Name: ${bookingData.name}
- Email: ${bookingData.email}
- Phone: ${bookingData.phone}

🔧 Service Details:
- Service Type: ${bookingData.serviceType === 'zoom' ? 'Zoom Session' : 'In-Home Visit'}
- Location: ${bookingData.location}
- Preferred Times: ${bookingData.preferredTimes}

💭 What They Need Help With:
"${bookingData.serviceNeeded}"

📞 Next Steps: Reply to this email or call ${bookingData.phone} to confirm the appointment.
    `;

    const mailOptions = {
      from: `"FocusedTech Coaching" <${process.env.GMAIL_USER || 'focusedtechcoach@gmail.com'}>`,
      to: businessEmail,
      subject: subject,
      text: textContent,
      html: htmlContent,
      replyTo: bookingData.email
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Booking notification sent successfully to ${businessEmail} for ${bookingData.name}`);
    return true;
  } catch (error) {
    console.error('❌ Gmail API error:', error);
    return false;
  }
}

export async function sendCustomerConfirmationGmail(
  bookingData: BookingData
): Promise<boolean> {
  try {
    const transporter = await createGmailTransporter();
    
    const subject = `✅ Appointment Request Received - FocusedTech Coaching`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px;">
          ✅ Thank You for Your Appointment Request!
        </h2>
        
        <p>Hi ${bookingData.name},</p>
        
        <p>We've received your request for a ${bookingData.serviceType === 'zoom' ? '💻 Zoom coaching session' : '🏠 in-home tech coaching visit'}. <strong>We'll contact you within 24 hours</strong> to confirm your appointment.</p>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">📋 Your Request Summary</h3>
          <p><strong>Service Type:</strong> ${bookingData.serviceType === 'zoom' ? '💻 Zoom Session' : '🏠 In-Home Visit'}</p>
          <p><strong>Location:</strong> ${bookingData.location}</p>
          <p><strong>Preferred Times:</strong> ${bookingData.preferredTimes}</p>
          <p><strong>Help Needed:</strong> ${bookingData.serviceNeeded}</p>
        </div>
        
        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>🔄 What happens next?</strong></p>
          <ul style="margin: 10px 0; padding-left: 20px;">
            <li>📞 We'll call or email you within 24 hours</li>
            <li>📅 We'll confirm your appointment time</li>
            <li>🏠 For in-home visits, we'll coordinate the exact location</li>
            <li>💻 For Zoom sessions, we'll send you the meeting link</li>
          </ul>
        </div>
        
        <p><strong>Questions?</strong> Call us at <strong>📞 (603) 555-0123</strong> or reply to this email.</p>
        
        <p>Best regards,<br>
        <strong>The FocusedTech Coaching Team</strong></p>
        
        <div style="text-align: center; margin-top: 30px; padding: 20px; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px; margin: 0;">
            FocusedTech Coaching | Patient tech help for phones, computers & smart homes<br>
            📧 focusedtechcoach@gmail.com | 📞 (603) 555-0123
          </p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"FocusedTech Coaching" <${process.env.GMAIL_USER || 'focusedtechcoach@gmail.com'}>`,
      to: bookingData.email,
      subject: subject,
      html: htmlContent,
      replyTo: process.env.GMAIL_USER || 'focusedtechcoach@gmail.com'
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Customer confirmation sent to ${bookingData.email}`);
    return true;
  } catch (error) {
    console.error('❌ Customer confirmation email error:', error);
    return false;
  }
}