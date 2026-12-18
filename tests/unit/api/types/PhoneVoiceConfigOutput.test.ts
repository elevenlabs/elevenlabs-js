import { describe, it, expect } from '@jest/globals';
import {
  phoneVoiceConfigOutput,
  phoneVoiceConfigOutputRequest,
  phoneVoiceConfigOutputResponse,
} from '../../../../src/api/types/PhoneVoiceConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PhoneVoiceConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      ringingTimeoutSecs: 1,
      twilioCallRecordingEnabled: true,
      twilioMachineDetection: {
        mode: 'enable',
        actions: [{ action: 'hang_up', answeredBy: ['human'] }],
      },
      mode: 'voice',
    } as never;
    const wire = phoneVoiceConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneVoiceConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ringingTimeoutSecs', () => {
    const value = {
      twilioCallRecordingEnabled: true,
      twilioMachineDetection: {
        mode: 'enable',
        actions: [{ action: 'hang_up', answeredBy: ['human'] }],
      },
      mode: 'voice',
    } as never;
    const wire = phoneVoiceConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneVoiceConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit twilioCallRecordingEnabled', () => {
    const value = {
      ringingTimeoutSecs: 1,
      twilioMachineDetection: {
        mode: 'enable',
        actions: [{ action: 'hang_up', answeredBy: ['human'] }],
      },
      mode: 'voice',
    } as never;
    const wire = phoneVoiceConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneVoiceConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit twilioMachineDetection', () => {
    const value = {
      ringingTimeoutSecs: 1,
      twilioCallRecordingEnabled: true,
      mode: 'voice',
    } as never;
    const wire = phoneVoiceConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneVoiceConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mode', () => {
    const value = {
      ringingTimeoutSecs: 1,
      twilioCallRecordingEnabled: true,
      twilioMachineDetection: {
        mode: 'enable',
        actions: [{ action: 'hang_up', answeredBy: ['human'] }],
      },
    } as never;
    const wire = phoneVoiceConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = phoneVoiceConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
