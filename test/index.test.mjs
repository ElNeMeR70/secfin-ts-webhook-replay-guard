import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-webhook-replay-guard', () => {
  const s = crypto.createHmac('sha256', 'sec').update('100.{}').digest('hex'); assert.equal(mod.verifySignedEvent({ secret: 'sec', timestamp: 100, rawBody: '{}', signature: s, now: 120 }), true);
});
