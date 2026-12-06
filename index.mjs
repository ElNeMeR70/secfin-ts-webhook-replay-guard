import crypto from 'node:crypto';
export function verifySignedEvent({ secret, timestamp, rawBody, signature, now = Math.floor(Date.now()/1000), tolerance = 300 }) {
  if (Math.abs(now - Number(timestamp)) > tolerance) return false;
  const exp = crypto.createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
  return exp.length === signature.length && crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(signature));
}
