import { describe, it, expect } from '@jest/globals';
import {
  recipientDeliveryCounts,
  recipientDeliveryCountsRequest,
  recipientDeliveryCountsResponse,
} from '../../../../src/api/types/RecipientDeliveryCounts';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RecipientDeliveryCounts', () => {
  it('round-trips fully populated', () => {
    const value = { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sent', () => {
    const value = { delivered: 1, read: 1, replied: 1, failed: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delivered', () => {
    const value = { sent: 1, read: 1, replied: 1, failed: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit read', () => {
    const value = { sent: 1, delivered: 1, replied: 1, failed: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replied', () => {
    const value = { sent: 1, delivered: 1, read: 1, failed: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failed', () => {
    const value = { sent: 1, delivered: 1, read: 1, replied: 1 } as never;
    const wire = recipientDeliveryCountsRequest.jsonOrThrow(value);
    const roundTripped = recipientDeliveryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
