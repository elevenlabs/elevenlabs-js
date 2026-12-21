import { describe, it, expect } from '@jest/globals';
import {
  sipColdConferenceTransferConfigOutput,
  sipColdConferenceTransferConfigOutputRequest,
  sipColdConferenceTransferConfigOutputResponse,
} from '../../../../src/api/types/SipColdConferenceTransferConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipColdConferenceTransferConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { destination: 'test-value', type: 'phone' },
    } as never;
    const wire = sipColdConferenceTransferConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = sipColdConferenceTransferConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
