import { describe, it, expect } from '@jest/globals';
import {
  voiceDesignRequestModel,
  voiceDesignRequestModelRequest,
  voiceDesignRequestModelResponse,
} from '../../../../../../src/api/resources/textToVoice/types/VoiceDesignRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceDesignRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoGenerateText', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit loudness', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guidanceScale', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit streamPreviews', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shouldEnhance', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remixingSessionId', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remixingSessionIterationId', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quality', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referenceAudioBase64', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      promptStrength: 0,
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promptStrength', () => {
    const value = {
      voiceDescription: 'test-value',
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
    } as never;
    const wire = voiceDesignRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceDescription', () => {
    const value = {
      voiceDescription: 42,
      modelId: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      shouldEnhance: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      quality: -1,
      referenceAudioBase64: 'test-value',
      promptStrength: 0,
    } as unknown;
    expect(() => voiceDesignRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
