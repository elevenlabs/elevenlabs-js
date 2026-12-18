import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataWebhook,
  conversationInitiationClientDataWebhookRequest,
  conversationInitiationClientDataWebhookResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataWebhook';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataWebhook', () => {
  it('round-trips fully populated', () => {
    const value = { url: 'test-value', requestHeaders: { key: 'test-value' } } as never;
    const wire = conversationInitiationClientDataWebhookRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataWebhookResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = { url: 42, requestHeaders: { key: 'test-value' } } as unknown;
    expect(() => conversationInitiationClientDataWebhookRequest.jsonOrThrow(value)).toThrow();
  });
});
