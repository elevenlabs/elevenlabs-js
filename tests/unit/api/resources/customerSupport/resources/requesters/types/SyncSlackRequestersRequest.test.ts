import { describe, it, expect } from '@jest/globals';
import {
  syncSlackRequestersRequest,
  syncSlackRequestersRequestRequest,
  syncSlackRequestersRequestResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/requesters/types/SyncSlackRequestersRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SyncSlackRequestersRequest', () => {
  it('round-trips fully populated', () => {
    const value = { integrationConnectionId: 'test-value' } as never;
    const wire = syncSlackRequestersRequestRequest.jsonOrThrow(value);
    const roundTripped = syncSlackRequestersRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string integrationConnectionId', () => {
    const value = { integrationConnectionId: 42 } as unknown;
    expect(() => syncSlackRequestersRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
