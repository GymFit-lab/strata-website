// Vercel serverless function: receives the quote form and emails it.
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY   your key from https://resend.com (free tier is fine)
//   QUOTE_TO_EMAIL   where quote requests should arrive, e.g. sales@yourcompany.com
//   QUOTE_FROM_EMAIL optional, a sender on a domain you verified in Resend
//                    (defaults to Resend's test sender onboarding@resend.dev)
// Without RESEND_API_KEY the request is only written to the function logs.

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const f = {
    name: body.name, company: body.company, email: body.email, phone: body.phone,
    from: body.from, to: body.to, mode: body.mode, cargo: body.cargo,
    weight: body.weight ? `${body.weight} ${body.unit || ''}`.trim() : '', date: body.date,
  };

  const missing = ['name', 'email', 'from', 'to'].filter((k) => !String(f[k] || '').trim());
  if (missing.length || !/^\S+@\S+\.\S+$/.test(f.email || '')) {
    return res.status(400).json({ ok: false, error: 'Missing or invalid fields', missing });
  }
  for (const k of Object.keys(f)) f[k] = String(f[k] || '').slice(0, 2000);

  const rows = [
    ['Name', f.name], ['Company', f.company], ['Email', f.email], ['Phone', f.phone],
    ['Pickup', f.from], ['Delivery', f.to], ['Mode', f.mode], ['Weight', f.weight],
    ['Ready to ship', f.date], ['Cargo', f.cargo],
  ];

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!key || !to) {
    console.log('Quote request (email not configured):', JSON.stringify(f));
    return res.status(200).json({ ok: true, delivered: false });
  }

  const html = `<h2>New quote request</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v) || '-'}</td></tr>`)
    .join('')}</table>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM_EMAIL || 'Quotes <onboarding@resend.dev>',
        to: [to],
        reply_to: f.email,
        subject: `Quote request: ${f.from} → ${f.to} (${f.mode || 'any mode'})`,
        html,
      }),
    });
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text());
      return res.status(502).json({ ok: false, error: 'Email service error' });
    }
    return res.status(200).json({ ok: true, delivered: true });
  } catch (err) {
    console.error('Send failed', err);
    return res.status(500).json({ ok: false, error: 'Send failed' });
  }
};
