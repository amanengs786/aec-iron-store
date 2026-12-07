// Creates a Razorpay order. The amount always comes from the catalogue, never from the browser.
import { getProduct } from '../../src/data/products.js';

const json = (status, body) => Response.json(body, { status });
const clean = (v) => String(v ?? '').trim().slice(0, 200);

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
  const { RAZORPAY_KEY_ID: keyId, RAZORPAY_KEY_SECRET: secret } = process.env;
  if (!keyId || !secret) return json(503, { error: 'Online payment is not set up' });

  const body = await req.json().catch(() => null);
  const product = getProduct(clean(body?.slug));
  if (!product?.price || !product.payOnline) return json(400, { error: 'This product cannot be paid for online' });

  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${keyId}:${secret}`).toString('base64')}`,
    },
    body: JSON.stringify({
      amount: product.price * 100, // paise
      currency: 'INR',
      // Shown on the payment in the Razorpay dashboard.
      notes: { product: product.name, name: clean(body.name), email: clean(body.email), phone: clean(body.phone) },
    }),
  });
  if (!res.ok) {
    console.error('Razorpay order failed', res.status, await res.text());
    return json(502, { error: 'Could not start the payment' });
  }
  const order = await res.json();
  return json(200, { keyId, orderId: order.id, amount: order.amount, currency: order.currency });
};
