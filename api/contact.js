// Vercel Serverless Function — simple contact endpoint
// Expects POST JSON: { name, email, message }
// Configure environment variable CONTACT_EMAIL or integrate with an email service / webhook.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Missing name or email' });
    }

    // TODO: replace with real email/send logic (SendGrid, Mailgun, or webhook)
    // Example: POST to an external webhook using fetch and store leads in Supabase

    console.log('Contact request:', { name, email, message });

    // For demo, echo back a friendly response
    return res.status(200).json({ ok: true, message: 'Contact received. We will follow up shortly.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
