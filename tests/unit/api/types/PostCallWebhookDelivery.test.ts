import { describe, it, expect } from '@jest/globals';
import {
  postCallWebhookDelivery,
  postCallWebhookDeliveryRequest,
  postCallWebhookDeliveryResponse,
} from '../../../../src/api/types/PostCallWebhookDelivery';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PostCallWebhookDelivery', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'delivered',
      reason: 'not_configured',
      httpStatusCode: 1,
      webhookId: 'test-value',
      attempts: 1,
      updatedAtUnixSecs: 1,
    } as never;
    const wire = postCallWebhookDeliveryRequest.jsonOrThrow(value);
    const roundTripped = postCallWebhookDeliveryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric attempts', () => {
    const value = {
      status: 'delivered',
      reason: 'not_configured',
      httpStatusCode: 1,
      webhookId: 'test-value',
      attempts: 'not-a-number',
      updatedAtUnixSecs: 1,
    } as unknown;
    expect(() => postCallWebhookDeliveryRequest.jsonOrThrow(value)).toThrow();
  });
});
