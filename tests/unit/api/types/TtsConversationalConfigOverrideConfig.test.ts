import { describe, it, expect } from '@jest/globals';
import {
  ttsConversationalConfigOverrideConfig,
  ttsConversationalConfigOverrideConfigRequest,
  ttsConversationalConfigOverrideConfigResponse,
} from '../../../../src/api/types/TtsConversationalConfigOverrideConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TtsConversationalConfigOverrideConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      modelId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportedVoices', () => {
    const value = {
      modelId: true,
      voiceId: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speed', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityBoost', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      cloneStrength: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cloneStrength', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      gainDb: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit gainDb', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      pronunciationDictionaryLocators: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      modelId: true,
      voiceId: true,
      supportedVoices: true,
      stability: true,
      speed: true,
      similarityBoost: true,
      cloneStrength: true,
      gainDb: true,
    } as never;
    const wire = ttsConversationalConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
