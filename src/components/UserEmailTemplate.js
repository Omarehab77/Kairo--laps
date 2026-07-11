// src/components/UserEmailTemplate.js
// This creates a beautiful HTML email template for users

export const generateUserEmailHTML = (userName, currentDate) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank you for contacting KAIRO LABS</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          line-height: 1.6;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          margin: 0;
          padding: 20px;
        }
        
        .email-wrapper {
          max-width: 600px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          transform: translateY(0);
          transition: transform 0.3s ease;
        }
        
        /* Header Section with Animated Gradient */
        .header {
          background: linear-gradient(135deg, #1e3a8a, #3b82f6, #8b5cf6, #06b6d4);
          background-size: 300% 300%;
          padding: 40px 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
          animation: gradientShift 10s ease infinite;
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .header::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Logo Container */
        .logo-container {
          width: 100px;
          height: 100px;
          margin: 0 auto 25px;
          background: white;
          border-radius: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 1;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .logo-text {
          font-size: 48px;
          font-weight: 800;
          background: linear-gradient(135deg, #1e3a8a, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        
        h1 {
          color: white;
          font-size: 32px;
          margin-bottom: 10px;
          font-weight: 700;
          position: relative;
          z-index: 1;
          text-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .subtitle {
          color: rgba(255, 255, 255, 0.95);
          font-size: 16px;
          position: relative;
          z-index: 1;
        }
        
        /* Content Section */
        .content {
          padding: 45px 35px;
          background: white;
        }
        
        .greeting {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 20px;
          background: linear-gradient(135deg, #1e3a8a, #3b82f6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        
        .message-card {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          padding: 30px;
          border-radius: 20px;
          margin: 25px 0;
          border-left: 5px solid #3b82f6;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .message-label {
          display: inline-block;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .message-content {
          color: #334155;
          font-size: 16px;
          line-height: 1.8;
          font-style: italic;
        }
        
        /* Info Grid */
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin: 30px 0;
        }
        
        .info-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        
        .info-icon {
          font-size: 32px;
          margin-bottom: 10px;
        }
        
        .info-title {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 5px;
          font-size: 14px;
        }
        
        .info-value {
          color: #64748b;
          font-size: 13px;
        }
        
        /* Timeline */
        .timeline {
          margin: 30px 0;
          padding: 0;
          list-style: none;
          position: relative;
        }
        
        .timeline::before {
          content: '';
          position: absolute;
          left: 20px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        }
        
        .timeline-item {
          padding-left: 50px;
          position: relative;
          margin-bottom: 25px;
        }
        
        .timeline-dot {
          position: absolute;
          left: 12px;
          top: 0;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #3b82f6;
          border: 3px solid white;
          box-shadow: 0 0 0 3px #3b82f6;
        }
        
        .timeline-title {
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 5px;
          font-size: 16px;
        }
        
        .timeline-text {
          color: #64748b;
          font-size: 14px;
        }
        
        /* Social Links */
        .social-links {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin: 30px 0;
          flex-wrap: wrap;
        }
        
        .social-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: #f8fafc;
          border-radius: 50px;
          text-decoration: none;
          color: #1e293b;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
        }
        
        .social-link:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        
        .social-link.instagram:hover { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; border-color: transparent; }
        .social-link.linkedin:hover { background: #0077b5; color: white; border-color: transparent; }
        .social-link.whatsapp:hover { background: #25D366; color: white; border-color: transparent; }
        .social-link.email:hover { background: #ea4335; color: white; border-color: transparent; }
        
        /* Footer */
        .footer {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          padding: 30px;
          text-align: center;
          border-top: 1px solid #e2e8f0;
        }
        
        .footer-text {
          color: #64748b;
          font-size: 13px;
          margin-bottom: 15px;
        }
        
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #1e3a8a, #3b82f6, #8b5cf6);
          color: white;
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 600;
          margin-top: 15px;
        }
        
        /* Responsive */
        @media (max-width: 600px) {
          .email-wrapper {
            border-radius: 16px;
          }
          .header {
            padding: 30px 20px;
          }
          .content {
            padding: 30px 20px;
          }
          h1 {
            font-size: 24px;
          }
          .greeting {
            font-size: 20px;
          }
          .info-grid {
            grid-template-columns: 1fr;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-wrapper">
        <!-- Header with Logo -->
        <div class="header">
          <div class="logo-container">
            <div class="logo-text">🚀</div>
          </div>
          <h1>Thank You for Reaching Out! 🎉</h1>
          <div class="subtitle">We're excited to connect with you</div>
        </div>
        
        <!-- Main Content -->
        <div class="content">
          <div class="greeting">
            Hello ${userName}! 👋
          </div>
          
          <p style="color: #475569; margin-bottom: 20px; font-size: 16px;">
            Thank you for contacting <strong style="background: linear-gradient(135deg, #1e3a8a, #3b82f6); -webkit-background-clip: text; background-clip: text; color: transparent;">KAIRO LABS</strong>. 
            We've received your message and we're thrilled to help you bring your ideas to life!
          </p>
          
          <!-- Message Summary -->
          <div class="message-card">
            <div class="message-label">
              📝 Your Message Summary
            </div>
            <div class="message-content">
              "${formMessage || 'We look forward to discussing your project with you!'}"
            </div>
          </div>
          
          <!-- What Happens Next -->
          <h3 style="color: #1e293b; margin: 25px 0 15px; font-size: 18px;">📋 What Happens Next?</h3>
          <ul class="timeline">
            <li class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-title">📧 Confirmation Received</div>
              <div class="timeline-text">We've received your message - ${currentDate}</div>
            </li>
            <li class="timeline-item">
              <div class="timeline-dot" style="background: #8b5cf6; box-shadow: 0 0 0 3px #8b5cf6;"></div>
              <div class="timeline-title">⏳ Review Process</div>
              <div class="timeline-text">Our team will review your message within 24 hours</div>
            </li>
            <li class="timeline-item">
              <div class="timeline-dot" style="background: #06b6d4; box-shadow: 0 0 0 3px #06b6d4;"></div>
              <div class="timeline-title">💬 Initial Response</div>
              <div class="timeline-text">We'll reach out to you via email or phone to discuss your project</div>
            </li>
            <li class="timeline-item">
              <div class="timeline-dot" style="background: #10b981; box-shadow: 0 0 0 3px #10b981;"></div>
              <div class="timeline-title">🚀 Project Kickoff</div>
              <div class="timeline-text">Let's turn your ideas into reality together!</div>
            </li>
          </ul>
          
          <!-- Quick Contact Info -->
          <h3 style="color: #1e293b; margin: 30px 0 15px; font-size: 18px;">📞 Need Immediate Assistance?</h3>
          <div class="info-grid">
            <div class="info-card">
              <div class="info-icon">📧</div>
              <div class="info-title">Email Us</div>
              <div class="info-value">kairo.labs.eg@gmail.com</div>
            </div>
            <div class="info-card">
              <div class="info-icon">📱</div>
              <div class="info-title">Call/WhatsApp</div>
              <div class="info-value">+20 15 50234869</div>
            </div>
            <div class="info-card">
              <div class="info-icon">⏰</div>
              <div class="info-title">Response Time</div>
              <div class="info-value">Within 24 hours</div>
            </div>
          </div>
          
          <!-- Connect With Us -->
          <h3 style="color: #1e293b; margin: 30px 0 15px; font-size: 18px;">🌐 Connect With Us</h3>
          <div class="social-links">
            <a href="https://www.instagram.com/kairo.labs.ai/" class="social-link instagram" style="text-decoration: none;">
              📷 Instagram
            </a>
            <a href="https://www.linkedin.com/company/kairo-labs-eg/" class="social-link linkedin" style="text-decoration: none;">
              🔗 LinkedIn
            </a>
            <a href="https://wa.me/201550234869" class="social-link whatsapp" style="text-decoration: none;">
              💬 WhatsApp
            </a>
            <a href="mailto:kairo.labs.eg@gmail.com" class="social-link email" style="text-decoration: none;">
              ✉️ Email
            </a>
          </div>
          
          <!-- Fun Fact -->
          <div style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 15px; border-radius: 12px; margin: 25px 0; text-align: center;">
            <p style="color: #92400e; font-size: 13px; margin: 0;">
              💡 <strong>Did you know?</strong> We build everything with cutting-edge AI technology, modern web frameworks, and smart automation!
            </p>
          </div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
          <p class="footer-text">
            This is an automated confirmation from KAIRO LABS.<br>
            We typically respond within 24 hours during business days.
          </p>
          <p class="footer-text" style="font-size: 11px;">
            © 2026 KAIRO LABS - AI Solutions • Web Applications • Automation Systems<br>
            Building the future, one project at a time. 🚀
          </p>
          <div class="badge">
            ✨ Innovation meets excellence ✨
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};