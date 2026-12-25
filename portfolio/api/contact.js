export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { name = '', email = '', message = '', website = '' } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // spam bot trap
  if (!name.trim() || name.length > 80 || !/^\S+@\S+\.\S+$/.test(email) || email.length > 120 || message.length < 10 || message.length > 3000)
    return res.status(400).json({ error: 'Invalid input' });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: process.env.CONTACT_TO,
      reply_to: email,
      subject: `Portfolio message from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `${message}\n\nFrom: ${name} <${email}>`
    })
  });
  if (!r.ok) { console.error(await r.text()); return res.status(502).json({ error: 'Send failed' }); }
  return res.status(200).json({ ok: true });
}
