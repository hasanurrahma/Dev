import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { CONTACT_INFO } from '@/data/site';

const MAX = {
  name: 100,
  email: 120,
  phone: 30,
  message: 2000,
};

function isNonEmptyString(v: unknown, max: number): v is string {
  return typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;
}

async function sendWithGmail(opts: {
  to: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  user: string;
  pass: string;
}) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: opts.user, pass: opts.pass },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${opts.user}>`,
    to: opts.to,
    replyTo: opts.email,
    subject: `Portfolio message from ${opts.name}`,
    text: [
      `Name: ${opts.name}`,
      `Email: ${opts.email}`,
      `Phone: ${opts.phone}`,
      '',
      opts.message,
    ].join('\n'),
    html: `
      <p><strong>Name:</strong> ${opts.name}</p>
      <p><strong>Email:</strong> ${opts.email}</p>
      <p><strong>Phone:</strong> ${opts.phone}</p>
      <p><strong>Message:</strong></p>
      <p>${opts.message.replace(/\n/g, '<br/>')}</p>
    `,
  });
}

async function sendWithWeb3Forms(opts: {
  accessKey: string;
  to: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: opts.accessKey,
      subject: `Portfolio message from ${opts.name}`,
      from_name: opts.name,
      email: opts.email,
      phone: opts.phone,
      message: opts.message,
      to: opts.to,
    }),
  });

  const data = (await res.json()) as { success?: boolean; message?: string };
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Web3Forms send failed');
  }
}

async function sendWithFormSubmit(
  opts: { to: string; name: string; email: string; phone: string; message: string },
  req: NextRequest,
) {
  const origin = req.headers.get('origin') || 'http://localhost:3000';
  const referer = req.headers.get('referer') || `${origin}/`;

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(opts.to)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: origin,
      Referer: referer,
    },
    body: JSON.stringify({
      name: opts.name,
      email: opts.email,
      phone: opts.phone,
      message: opts.message,
      _subject: `Portfolio message from ${opts.name}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: opts.email,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
  };

  return { ok: res.ok, data };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = body?.name;
    const email = body?.email;
    const phone = body?.phone;
    const message = body?.message;

    if (
      !isNonEmptyString(name, MAX.name) ||
      !isNonEmptyString(email, MAX.email) ||
      !isNonEmptyString(phone, MAX.phone) ||
      !isNonEmptyString(message, MAX.message)
    ) {
      return NextResponse.json({ error: 'Invalid form data.' }, { status: 400 });
    }

    const clean = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    };

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const to = process.env.CONTACT_EMAIL?.trim() || CONTACT_INFO.email;
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    const gmailUser = process.env.GMAIL_USER?.trim() || to;
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();

    if (web3Key) {
      await sendWithWeb3Forms({ accessKey: web3Key, to, ...clean });
      return NextResponse.json({
        ok: true,
        mode: 'web3forms',
        message: `Sent to ${to}. Check Inbox and Spam.`,
      });
    }

    if (gmailPass) {
      await sendWithGmail({ to, user: gmailUser, pass: gmailPass, ...clean });
      return NextResponse.json({
        ok: true,
        mode: 'gmail',
        message: `Sent to ${to}. Check Inbox and Spam.`,
      });
    }

    const { ok, data } = await sendWithFormSubmit({ to, ...clean }, req);
    const providerMsg = String(data.message || '');

    if (/activation|activate/i.test(providerMsg)) {
      return NextResponse.json({
        ok: true,
        mode: 'activation',
        message:
          `Open Gmail for ${to} (Inbox + Spam) and click the FormSubmit “Activate Form” link once. Then submit the form again.`,
      });
    }

    if (!ok || data.success === false || data.success === 'false') {
      return NextResponse.json(
        {
          error:
            providerMsg ||
            `Could not send. Email me directly at ${to}, or add WEB3FORMS_ACCESS_KEY in .env.local.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      mode: 'formsubmit',
      message: `Submitted to ${to}. Check Inbox and Spam (and Promotions). First time may send an Activate Form email instead of your message.`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to send message.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
