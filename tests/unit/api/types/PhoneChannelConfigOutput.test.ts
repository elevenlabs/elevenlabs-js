import { describe, it, expect } from '@jest/globals';
import {
  phoneChannelConfigOutput,
  phoneChannelConfigOutputRequest,
  phoneChannelConfigOutputResponse,
} from '../../../../src/api/types/PhoneChannelConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PhoneChannelConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentPhoneNumberId: 'test-value',
      modeConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
        mode: 'voice',
      },
    } as never;
    const wire = phoneChannelConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneChannelConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modeConfig', () => {
    const value = { agentPhoneNumberId: 'test-value' } as never;
    const wire = phoneChannelConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneChannelConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentPhoneNumberId', () => {
    const value = {
      agentPhoneNumberId: 42,
      modeConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
        mode: 'voice',
      },
    } as unknown;
    expect(() => phoneChannelConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
