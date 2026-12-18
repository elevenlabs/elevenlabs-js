import { describe, it, expect } from '@jest/globals';
import {
  alertingWebhookNotifierResponse_3,
  alertingWebhookNotifierResponseRequest,
  alertingWebhookNotifierResponseResponse,
} from '../../../../src/api/types/AlertingWebhookNotifierResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingWebhookNotifierResponse', () => {
  it('round-trips fully populated', () => {
    const value = { webhookId: 'test-value' } as never;
    const wire = alertingWebhookNotifierResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingWebhookNotifierResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string webhookId', () => {
    const value = { webhookId: 42 } as unknown;
    expect(() => alertingWebhookNotifierResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
