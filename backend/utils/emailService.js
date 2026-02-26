const SibApiV3Sdk = require('sib-api-v3-sdk');
require('dotenv').config();

const client = SibApiV3Sdk.ApiClient.instance;
const apiKey = client.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;

const sendEmailNotification = async (to, studentName, projectTitle, decision) => {
  const decisionReadable = decision === 'guide_approved' ? 'approved by Guide'
                         : decision === 'hod_approved' ? 'approved by HOD'
                         : 'rejected';

  const subject = `📢 Project "${projectTitle}" Status: ${decisionReadable}`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 16px;">
      <h2 style="color: #4CAF50;">Project Status Update</h2>
      <p>Hello <strong>${studentName}</strong>,</p>
      <p>Your project titled <strong>"${projectTitle}"</strong> has been <strong>${decisionReadable}</strong>.</p>
      <p>Please log in to the system for more details or next steps.</p>
      <br/>
      <p style="font-size: 14px; color: #555;">This is an automated message from the Project Approval System.</p>
    </div>
  `;

  const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

  const sendSmtpEmail = {
    sender: { name: 'Project Approval System', email: process.env.FROM_EMAIL },
    to: [{ email: to }],
    subject: subject,
    htmlContent: htmlContent,
  };

  try {
    const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('✅ Email sent via Brevo:', response.messageId);
  } catch (error) {
    console.error('❌ Failed to send email via Brevo:', error.response?.body || error);
  }
};

module.exports = sendEmailNotification;

// For manual testing:
if (require.main === module) {
  sendEmailNotification(
    'p650294@gmail.com',
    '📢 Brevo Test Email',
    '<p>Hello from Brevo! 🎉 Your integration is working.</p>'
  );
}