// Checks Razorpay's signature, so a payment is only called successful when it really is.
import { createHmac, timingSafeEqual } from 'node:crypto';

export default async (req) => {
  if (req.method !== 'POST') return Response.json({ ok: false }, { status: 405 });
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return Response.json({ ok: false }, { status: 503 });

  const p = (await req.json().catch(() => null)) ?? {};
  const expected = createHmac('sha256', secret).update(`${p.razorpay_order_id}|${p.razorpay_payment_id}`).digest();
  const given = Buffer.from(String(p.razorpay_signature ?? ''), 'hex');
  const ok = given.length === expected.length && timingSafeEqual(given, expected);
  return Response.json({ ok }, { status: ok ? 200 : 400 });
};
