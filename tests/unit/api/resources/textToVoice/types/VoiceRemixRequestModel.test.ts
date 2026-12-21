import { describe, it, expect } from '@jest/globals';
import {
  voiceRemixRequestModel,
  voiceRemixRequestModelRequest,
  voiceRemixRequestModelResponse,
} from '../../../../../../src/api/resources/textToVoice/types/VoiceRemixRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceRemixRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      voiceDescription: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoGenerateText', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit loudness', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guidanceScale', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit streamPreviews', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remixingSessionId', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remixingSessionIterationId', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promptStrength', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      modelId: 'eleven_ttv_v3',
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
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
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
    } as never;
    const wire = voiceRemixRequestModelRequest.jsonOrThrow(value);
    const roundTripped = voiceRemixRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceDescription', () => {
    const value = {
      voiceDescription: 42,
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      streamPreviews: true,
      remixingSessionId: 'test-value',
      remixingSessionIterationId: 'test-value',
      promptStrength: 0,
      modelId: 'eleven_ttv_v3',
    } as unknown;
    expect(() => voiceRemixRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
