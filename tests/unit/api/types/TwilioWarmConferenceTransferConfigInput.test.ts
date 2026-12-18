import { describe, it, expect } from '@jest/globals';
import {
  twilioWarmConferenceTransferConfigInput,
  twilioWarmConferenceTransferConfigInputRequest,
  twilioWarmConferenceTransferConfigInputResponse,
} from '../../../../src/api/types/TwilioWarmConferenceTransferConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TwilioWarmConferenceTransferConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      postDialDigits: { value: 'test-value', type: 'static' },
    } as never;
    const wire = twilioWarmConferenceTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = twilioWarmConferenceTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
    const value = { transferDestination: { destination: 'test-value', type: 'phone' } } as never;
    const wire = twilioWarmConferenceTransferConfigInputRequest.jsonOrThrow(value);
    const roundTripped = twilioWarmConferenceTransferConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
