import { Resend } from "resend";

class EmailService {
  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async sendWaitlistWelcomeEmail(email) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || "INVENTORY <noreply@example.com>",
        to: [email],
        subject: "Welcome to INVENTORY Waitlist! 🎉",
        html: this.getWelcomeEmailTemplate(),
      });

      if (error) {
        console.error("Resend API error:", error);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.error("Email sending failed:", error);
      return { success: false, error: error.message };
    }
  }

  async sendWaitlistNotificationEmail(adminEmail, waitlistData) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || "INVENTORY <noreply@example.com>",
        to: [adminEmail],
        subject: "New Waitlist Entry - INVENTORY",
        html: this.getNotificationEmailTemplate(waitlistData),
      });

      if (error) {
        console.error("Resend API error:", error);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.error("Email sending failed:", error);
      return { success: false, error: error.message };
    }
  }

  getWelcomeEmailTemplate() {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to INVENTORY Waitlist</title>
      </head>
      <body style="margin: 0; padding: 0; background: linear-gradient(135deg, #1E3A5F 0%, #2C4A7A 50%, #008C8C 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; min-height: 100vh;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: linear-gradient(135deg, #1E3A5F 0%, #2C4A7A 50%, #008C8C 100%); min-height: 100vh;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <!-- Main Container -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 800px; background-color: #ffffff; border-radius: 24px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); overflow: hidden;">
                
                <!-- Header Section -->
                <tr>
                  <td style="background-color: #ffffff; padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center" style="padding: 60px 40px 40px;">
                          <!-- INVENTORY Title -->
                          <h1 style="color: #1E3A5F; font-size: 48px; margin: 0 0 20px 0; font-weight: 800; letter-spacing: -2px;">INVENTORY</h1>
                          
                          <!-- Welcome Message -->
                          <h2 style="color: #1E3A5F; font-size: 36px; margin: 0 0 16px 0; font-weight: 800; text-align: center; line-height: 1.2; text-transform: uppercase; letter-spacing: -1px;">
                            Welcome to the Future! ��
                          </h2>
                          <p style="color: #333333; font-size: 20px; margin: 0; text-align: center; line-height: 1.5;">
                            You're now part of an exclusive group that will get early access to INVENTORY
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main Content -->
                <tr>
                  <td style="padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 40px;">
                          
                          <!-- Main Description -->
                          <div style="text-align: center; margin-bottom: 40px;">
                            <h3 style="color: #1E3A5F; font-size: 32px; margin: 0 0 20px 0; font-weight: 800; text-transform: uppercase; letter-spacing: -1px;">
                              Simple Indirect Inventory Management Software
                            </h3>
                            <p style="color: #333333; font-size: 18px; line-height: 1.7; margin: 0;">
                              Streamline your inventory operations with intelligent tracking, optimization, and control.
                            </p>
                          </div>

                          <!-- Features Section -->
                          <div style="margin: 40px 0;">
                            
                            <!-- Feature 1 -->
                            <div style="background-color: #F7F9FC; border: 1px solid #E6E6E6; border-radius: 16px; padding: 24px; margin-bottom: 20px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                              <h4 style="color: #1E3A5F; margin: 0 0 12px 0; font-size: 20px; font-weight: 700;">Simple User Interface</h4>
                              <p style="color: #333333; font-size: 16px; margin: 0; line-height: 1.5;">
                                A game-style user interface motivates technicians to log parts usage, improving accuracy and driving higher user adoption.
                              </p>
                            </div>

                            <!-- Feature 2 -->
                            <div style="background-color: #F7F9FC; border: 1px solid #E6E6E6; border-radius: 16px; padding: 24px; margin-bottom: 20px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                              <h4 style="color: #1E3A5F; margin: 0 0 12px 0; font-size: 20px; font-weight: 700;">�� AI-Powered Optimization</h4>
                              <p style="color: #333333; font-size: 16px; margin: 0; line-height: 1.5;">
                                Built-in AI cleans messy part data and delivers actionable recommendations, helping reduce costs and improve supplier leverage.
                              </p>
                            </div>

                            <!-- Feature 3 -->
                            <div style="background-color: #F7F9FC; border: 1px solid #E6E6E6; border-radius: 16px; padding: 24px; margin-bottom: 20px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                              <h4 style="color: #1E3A5F; margin: 0 0 12px 0; font-size: 20px; font-weight: 700;">☁️ Simple & Reliable Deployment</h4>
                              <p style="color: #333333; font-size: 16px; margin: 0; line-height: 1.5;">
                                Cloud-based and mobile-first with offline capability, INVENTORY delivers fast setup and reliable access without IT complexity.
                              </p>
                            </div>
                          </div>

                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #F7F9FC; padding: 30px 40px; border-top: 1px solid #E6E6E6;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center">
                          <p style="color: #6b7280; font-size: 14px; margin: 0 0 16px 0;">
                            Best regards,<br>
                            <strong style="color: #1E3A5F;">The INVENTORY Team</strong>
                          </p>
                          <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                            This email was sent because you joined our waitlist.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }

  getNotificationEmailTemplate(email) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Waitlist Entry - INVENTORY</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f8fafc;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <!-- Main Container -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); overflow: hidden;">
                
                <!-- Header Section -->
                <tr>
                  <td style="background-color: #1E3A5F; padding: 40px; text-align: center;">
                    <h1 style="color: #ffffff; font-size: 32px; margin: 0 0 8px 0; font-weight: 800; letter-spacing: -1px;">INVENTORY</h1>
                    <p style="color: rgba(255, 255, 255, 0.8); font-size: 16px; margin: 0;">Admin Notification</p>
                  </td>
                </tr>

                <!-- Main Content -->
                <tr>
                  <td style="padding: 40px;">
                    
                    <h2 style="color: #1E3A5F; font-size: 24px; margin: 0 0 24px 0; font-weight: 700; text-align: center;">
                      New Waitlist Entry! 🎉
                    </h2>
                    
                    <!-- Entry Details -->
                    <div style="background-color: #F7F9FC; border: 1px solid #E6E6E6; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                      <h3 style="color: #1E3A5F; margin: 0 0 16px 0; font-size: 18px; font-weight: 600;">Entry Details</h3>
                      
                      <p style="color: #333333; font-size: 16px; margin: 0 0 8px 0;">
                        <strong style="color: #1E3A5F;">Email:</strong> ${email}
                      </p>
                      
                      <p style="color: #6b7280; font-size: 14px; margin: 16px 0 0 0;">
                        <strong>Timestamp:</strong> ${new Date().toLocaleString()}
                      </p>
                    </div>

                    <!-- Simple Message -->
                    <div style="text-align: center;">
                      <p style="color: #6b7280; font-size: 16px; margin: 0;">
                        Your waitlist is growing! A new person has joined INVENTORY.
                      </p>
                    </div>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #F7F9FC; padding: 24px; border-top: 1px solid #E6E6E6; text-align: center;">
                    <p style="color: #6b7280; font-size: 14px; margin: 0;">
                      <strong style="color: #1E3A5F;">INVENTORY Admin Panel</strong><br>
                      Automated notification system
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }
}

export default new EmailService();
