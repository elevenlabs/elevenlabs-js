import { describe, it, expect } from '@jest/globals';
import {
  transferRuleOutput,
  transferRuleOutputRequest,
  transferRuleOutputResponse,
} from '../../../../src/api/types/TransferRuleOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferRuleOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      providerConfigs: [
        {
          type: 'twilio',
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            postDialDigits: { value: 'test-value', type: 'static' },
            type: 'twilio_warm_conference_transfer',
          },
        },
      ],
      condition: 'test-value',
    } as never;
    const wire = transferRuleOutputRequest.jsonOrThrow(value);
    const roundTripped = transferRuleOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string condition', () => {
    const value = {
      providerConfigs: [
        {
          type: 'twilio',
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            postDialDigits: { value: 'test-value', type: 'static' },
            type: 'twilio_warm_conference_transfer',
          },
        },
      ],
      condition: 42,
    } as unknown;
    expect(() => transferRuleOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
