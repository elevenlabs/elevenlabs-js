import { describe, it, expect } from '@jest/globals';
import {
  leadDeliveryView,
  leadDeliveryViewRequest,
  leadDeliveryViewResponse,
} from '../../../../src/api/types/LeadDeliveryView';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LeadDeliveryView', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'pending',
      stage: 'queued',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorMessage: 'test-value',
    } as never;
    const wire = leadDeliveryViewRequest.jsonOrThrow(value);
    const roundTripped = leadDeliveryViewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
