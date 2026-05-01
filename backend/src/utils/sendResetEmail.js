const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendResetEmail = async (email, resetToken) => {
  const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
  const resetLink = `${frontendUrl}/reset-password/${resetToken}`;

  await resend.emails.send({
    from: "Kafi's World <noreply@smahkafi.xyz>",
    to: email,
    subject: "Reset your Kafi's World password",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Reset Password</title>
        </head>
        <body style="margin:0; padding:0; background-color:#f4f7fb; font-family:Arial, Helvetica, sans-serif; color:#1f2937;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f7fb; padding:32px 12px;">
            <tr>
              <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#ffffff; border-radius:18px; overflow:hidden; box-shadow:0 12px 30px rgba(15,23,42,0.10);">
                  
                  <tr>
                    <td style="background:linear-gradient(135deg,#0f172a,#1d4ed8); padding:32px 28px; text-align:center;">
                      <h1 style="margin:0; color:#ffffff; font-size:26px; font-weight:700; letter-spacing:0.3px;">
                        Kafi's World
                      </h1>
                      <p style="margin:10px 0 0; color:#dbeafe; font-size:14px;">
                        Secure Password Reset Request
                      </p>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:34px 28px 20px;">
                      <h2 style="margin:0 0 14px; color:#111827; font-size:22px; font-weight:700;">
                        Reset your password
                      </h2>

                      <p style="margin:0 0 16px; color:#4b5563; font-size:15px; line-height:1.7;">
                        We received a request to reset the password for your Kafi's World account.
                        Click the button below to create a new password.
                      </p>

                      <div style="text-align:center; margin:30px 0;">
                        <a href="${resetLink}" target="_blank" style="display:inline-block; background:linear-gradient(135deg,#2563eb,#1d4ed8); color:#ffffff; text-decoration:none; padding:14px 26px; border-radius:999px; font-size:15px; font-weight:700;">
                          Reset Password
                        </a>
                      </div>

                      <p style="margin:0 0 14px; color:#4b5563; font-size:14px; line-height:1.7;">
                        This password reset link will expire in <strong>10 minutes</strong>.
                      </p>

                      <p style="margin:0 0 18px; color:#4b5563; font-size:14px; line-height:1.7;">
                        If the button does not work, copy and paste this link into your browser:
                      </p>

                      <p style="margin:0; word-break:break-all; background-color:#f3f4f6; border:1px solid #e5e7eb; padding:14px; border-radius:12px; color:#2563eb; font-size:13px; line-height:1.6;">
                        ${resetLink}
                      </p>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:8px 28px 30px;">
                      <div style="background-color:#fff7ed; border:1px solid #fed7aa; border-radius:14px; padding:16px;">
                        <p style="margin:0; color:#9a3412; font-size:13px; line-height:1.7;">
                          <strong>Security note:</strong> If you did not request this password reset,
                          please ignore this email. Your account will remain secure and no changes will be made.
                        </p>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td style="background-color:#f9fafb; padding:20px 28px; text-align:center; border-top:1px solid #e5e7eb;">
                      <p style="margin:0; color:#6b7280; font-size:12px; line-height:1.6;">
                        This is an automated email from Kafi's World.<br />
                        Please do not reply to this email.
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });
};

module.exports = sendResetEmail;