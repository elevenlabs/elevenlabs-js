import { describe, it, expect } from '@jest/globals';
import {
  sendTextVoiceSettings,
  sendTextVoiceSettingsRequest,
  sendTextVoiceSettingsResponse,
} from '../../../../src/api/types/SendTextVoiceSettings';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendTextVoiceSettings', () => {
  it('round-trips fully populated', () => {
    const value = {
      stability: 1,
      similarityBoost: 1,
      style: 1,
      useSpeakerBoost: true,
      speed: 1,
    } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = { similarityBoost: 1, style: 1, useSpeakerBoost: true, speed: 1 } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityBoost', () => {
    const value = { stability: 1, style: 1, useSpeakerBoost: true, speed: 1 } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit style', () => {
    const value = { stability: 1, similarityBoost: 1, useSpeakerBoost: true, speed: 1 } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useSpeakerBoost', () => {
    const value = { stability: 1, similarityBoost: 1, style: 1, speed: 1 } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speed', () => {
    const value = { stability: 1, similarityBoost: 1, style: 1, useSpeakerBoost: true } as never;
    const wire = sendTextVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = sendTextVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
