import { describe, it, expect } from '@jest/globals';
import {
  twilioTransferInputConfig,
  twilioTransferInputConfigRequest,
  twilioTransferInputConfigResponse,
} from '../../../../src/api/types/TwilioTransferInputConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TwilioTransferInputConfig', () => {
  it('accepts branch: TwilioWarmConferenceTransferConfigInput', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      postDialDigits: { value: 'test-value', type: 'static' },
      type: 'twilio_warm_conference_transfer',
    } as never;
    expect(() =>
      twilioTransferInputConfigResponse.parseOrThrow(
        twilioTransferInputConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TwilioColdBlindTransferConfigInput', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      postDialDigits: { value: 'test-value', type: 'static' },
      type: 'twilio_cold_blind_transfer',
    } as never;
    expect(() =>
      twilioTransferInputConfigResponse.parseOrThrow(
        twilioTransferInputConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
