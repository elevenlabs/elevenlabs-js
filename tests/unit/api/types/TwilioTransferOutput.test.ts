import { describe, it, expect } from '@jest/globals';
import {
  twilioTransferOutput,
  twilioTransferOutputRequest,
  twilioTransferOutputResponse,
} from '../../../../src/api/types/TwilioTransferOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TwilioTransferOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      config: {
        transferDestination: { destination: 'test-value', type: 'phone' },
        postDialDigits: { value: 'test-value', type: 'static' },
        type: 'twilio_warm_conference_transfer',
      },
    } as never;
    const wire = twilioTransferOutputRequest.jsonOrThrow(value);
    const roundTripped = twilioTransferOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
