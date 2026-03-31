import { Resend } from 'resend';

interface QuoteBody {
  name: string;
  email: string;
  phone: string;
  interests: string[];
  details: string;
  _trap?: string;
}

const esc = (s: string) =>
  String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

export default async function handler(
  req: { method: string; body: QuoteBody },
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, interests, details, _trap } = req.body;

  // Honeypot: si está relleno es un bot
  if (_trap) {
    return res.status(200).json({ ok: true });
  }

  if (!name || !email || !phone || !details) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('RESEND_API_KEY no configurada');
    return res.status(200).json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    const emailTo = process.env.EMAIL_TO || 'pintorjaca00@gmail.com';

    await resend.emails.send({
      from: 'Pinturas Fernández <onboarding@resend.dev>',
      to: emailTo,
      replyTo: email,
      subject: `Nueva solicitud de presupuesto — ${name}`,
      html: `
        <h2 style="color:#1a1a1a">Nueva solicitud de presupuesto</h2>
        <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:500px">
          <tr><td style="font-weight:bold;color:#888">Nombre</td><td>${esc(name)}</td></tr>
          <tr><td style="font-weight:bold;color:#888">Email</td><td>${esc(email)}</td></tr>
          <tr><td style="font-weight:bold;color:#888">Teléfono</td><td>${esc(phone)}</td></tr>
          <tr><td style="font-weight:bold;color:#888">Servicios</td><td>${interests.length ? interests.map(esc).join(', ') : '—'}</td></tr>
          <tr><td style="font-weight:bold;color:#888;vertical-align:top">Detalles</td><td>${esc(details)}</td></tr>
        </table>
      `
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'No se pudo enviar el email' });
  }
}
