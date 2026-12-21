import { describe, it, expect } from '@jest/globals';
import {
  ttsVoiceSettings,
  ttsVoiceSettingsRequest,
  ttsVoiceSettingsResponse,
} from '../../../../src/api/types/TtsVoiceSettings';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TtsVoiceSettings', () => {
  it('round-trips fully populated', () => {
    const value = {
      stability: 0,
      similarityBoost: 0,
      style: 0,
      useSpeakerBoost: true,
      speed: 0.7,
    } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = { similarityBoost: 0, style: 0, useSpeakerBoost: true, speed: 0.7 } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityBoost', () => {
    const value = { stability: 0, style: 0, useSpeakerBoost: true, speed: 0.7 } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit style', () => {
    const value = { stability: 0, similarityBoost: 0, useSpeakerBoost: true, speed: 0.7 } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useSpeakerBoost', () => {
    const value = { stability: 0, similarityBoost: 0, style: 0, speed: 0.7 } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speed', () => {
    const value = { stability: 0, similarityBoost: 0, style: 0, useSpeakerBoost: true } as never;
    const wire = ttsVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = ttsVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
