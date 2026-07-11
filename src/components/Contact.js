// Updated handleSubmit function - simplified version
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setStatus({ sent: false, error: false, message: '' });

  if (!form.name || !form.email || !form.message) {
    setStatus({ sent: false, error: true, message: '❌ Please fill in all fields.' });
    setIsLoading(false);
    return;
  }

  try {
    const currentDate = new Date().toLocaleString('en-US', { 
      dateStyle: 'full', 
      timeStyle: 'medium' 
    });

    // Send to ADMIN (you)
    await emailjs.send(
      'service_ufq7ed5',
      'template_0ssotga',
      {
        user_name: form.name,
        user_email: form.email,
        message: form.message,
        current_date: currentDate
      },
      'a65_KeFAX-CXvH4sC'
    );

    // Send to USER - using the complete HTML template in EmailJS
    await emailjs.send(
      'service_ufq7ed5',
      'template_clulnwf',
      {
        user_name: form.name,
        user_email: form.email,
        message: form.message,
        current_date: currentDate
      },
      'a65_KeFAX-CXvH4sC'
    );

    setStatus({ 
      sent: true, 
      error: false, 
      message: '✓ Message sent! Check your email for confirmation.' 
    });
    setForm({ name: '', email: '', message: '' });
    
    setTimeout(() => {
      setStatus({ sent: false, error: false, message: '' });
    }, 5000);
    
  } catch (error) {
    console.error('Error:', error);
    setStatus({ 
      sent: false, 
      error: true, 
      message: '❌ Failed to send. Please try again.' 
    });
  } finally {
    setIsLoading(false);
  }
};