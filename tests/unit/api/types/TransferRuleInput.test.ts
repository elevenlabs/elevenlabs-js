import { describe, it, expect } from '@jest/globals';
import {
  transferRuleInput,
  transferRuleInputRequest,
  transferRuleInputResponse,
} from '../../../../src/api/types/TransferRuleInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferRuleInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
      condition: 'test-value',
    } as never;
    const wire = transferRuleInputRequest.jsonOrThrow(value);
    const roundTripped = transferRuleInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string condition', () => {
    const value = {
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
      condition: 42,
    } as unknown;
    expect(() => transferRuleInputRequest.jsonOrThrow(value)).toThrow();
  });
});
