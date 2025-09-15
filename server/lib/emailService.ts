// SendGrid email service for appointment notifications
// Blueprint reference: javascript_sendgrid integration
import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

interface BookingData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  location: string;
  preferredTimes: string;
  serviceNeeded: string;
}

export async function sendBookingNotification(
  bookingData: BookingData,
  businessEmail: string = "focusedtechcoach@gmail.com"
): Promise<boolean> {
  try {
    const subject = `New ${bookingData.serviceType === 'zoom' ? 'Zoom' : 'In-Home'} Appointment Request - ${bookingData.name}`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px;">
          New Appointment Request
        </h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Customer Information</h3>
          <p><strong>Name:</strong> ${bookingData.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${bookingData.email}">${bookingData.email}</a></p>
          <p><strong>Phone:</strong> <a href="tel:${bookingData.phone}">${bookingData.phone}</a></p>
        </div>
        
        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Service Details</h3>
          <p><strong>Service Type:</strong> ${bookingData.serviceType === 'zoom' ? 'Zoom Session' : 'In-Home Visit'}</p>
          <p><strong>Location:</strong> ${bookingData.location}</p>
          <p><strong>Preferred Times:</strong> ${bookingData.preferredTimes}</p>
        </div>
        
        <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">What They Need Help With</h3>
          <p>${bookingData.serviceNeeded}</p>
        </div>
        
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin-top: 30px;">
          <p style="margin: 0; font-size: 14px; color: #6b7280;">
            <strong>Next Steps:</strong> Reply to this email or call ${bookingData.phone} to confirm the appointment.
          </p>
        </div>
      </div>
    `;

    const textContent = `
New Appointment Request

Customer Information:
- Name: ${bookingData.name}
- Email: ${bookingData.email}
- Phone: ${bookingData.phone}

Service Details:
- Service Type: ${bookingData.serviceType === 'zoom' ? 'Zoom Session' : 'In-Home Visit'}
- Location: ${bookingData.location}
- Preferred Times: ${bookingData.preferredTimes}

What They Need Help With:
${bookingData.serviceNeeded}

Next Steps: Reply to this email or call ${bookingData.phone} to confirm the appointment.
    `;

    const msg = {
      to: businessEmail,
      from: 'noreply@focusedcoaching.replit.app', // Using verified domain
      subject: subject,
      text: textContent,
      html: htmlContent,
      replyTo: bookingData.email // Allow easy reply to customer
    };

    await sgMail.send(msg);
    console.log(`Booking notification sent successfully for ${bookingData.name}`);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendCustomerConfirmation(
  bookingData: BookingData
): Promise<boolean> {
  try {
    const subject = `Appointment Request Received - FocusedTech Coaching`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px;">
          Thank You for Your Appointment Request!
        </h2>
        
        <p>Hi ${bookingData.name},</p>
        
        <p>We've received your request for a ${bookingData.serviceType === 'zoom' ? 'Zoom coaching session' : 'in-home tech coaching visit'}. We'll contact you within 24 hours to confirm your appointment.</p>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Your Request Summary</h3>
          <p><strong>Service Type:</strong> ${bookingData.serviceType === 'zoom' ? 'Zoom Session' : 'In-Home Visit'}</p>
          <p><strong>Location:</strong> ${bookingData.location}</p>
          <p><strong>Preferred Times:</strong> ${bookingData.preferredTimes}</p>
          <p><strong>Help Needed:</strong> ${bookingData.serviceNeeded}</p>
        </div>
        
        <p><strong>What happens next?</strong></p>
        <ul>
          <li>We'll call or email you within 24 hours</li>
          <li>We'll confirm your appointment time</li>
          <li>For in-home visits, we'll coordinate the exact location</li>
          <li>For Zoom sessions, we'll send you the meeting link</li>
        </ul>
        
        <p>Questions? Call us at <strong>(603) 555-0123</strong> or reply to this email.</p>
        
        <p>Best regards,<br>
        The FocusedTech Coaching Team</p>
      </div>
    `;

    const msg = {
      to: bookingData.email,
      from: 'noreply@focusedcoaching.replit.app',
      subject: subject,
      html: htmlContent,
      replyTo: 'focusedtechcoach@gmail.com'
    };

    await sgMail.send(msg);
    console.log(`Customer confirmation sent to ${bookingData.email}`);
    return true;
  } catch (error) {
    console.error('Customer confirmation email error:', error);
    return false;
  }
}