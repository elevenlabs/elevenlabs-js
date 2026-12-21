import { describe, it, expect } from '@jest/globals';
import {
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost,
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest,
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse,
} from '../../../../../../src/api/resources/speechToSpeech/types/BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      audio: new ArrayBuffer(0),
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileFormat', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceChangerMode', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pitchShiftSemitones', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentStrength', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      melodyStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit melodyStrength', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      cadenceStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cadenceStrength', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      targetAccent: 'american',
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetAccent', () => {
    const value = {
      audio: new ArrayBuffer(0),
      modelId: 'test-value',
      voiceSettings: 'test-value',
      seed: 1,
      removeBackgroundNoise: true,
      fileFormat: 'pcm_s16le_16',
      voiceChangerMode: 'speech',
      pitchShiftSemitones: -24,
      accentStrength: 0,
      melodyStrength: 0,
      cadenceStrength: 0,
    } as never;
    const wire = bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
