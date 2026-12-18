import { describe, it, expect } from '@jest/globals';
import {
  twilioWarmConferenceTransferConfigOutputPostDialDigits,
  twilioWarmConferenceTransferConfigOutputPostDialDigitsRequest,
  twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse,
} from '../../../../src/api/types/TwilioWarmConferenceTransferConfigOutputPostDialDigits';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TwilioWarmConferenceTransferConfigOutputPostDialDigits', () => {
  it('accepts branch: PostDialDigitsStatic', () => {
    const value = { value: 'test-value', type: 'static' } as never;
    expect(() =>
      twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse.parseOrThrow(
        twilioWarmConferenceTransferConfigOutputPostDialDigitsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PostDialDigitsDynamicVariable', () => {
    const value = { value: 'test-value', type: 'dynamic' } as never;
    expect(() =>
      twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse.parseOrThrow(
        twilioWarmConferenceTransferConfigOutputPostDialDigitsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
