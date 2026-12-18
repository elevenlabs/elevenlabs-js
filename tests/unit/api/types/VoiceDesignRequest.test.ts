import { describe, it, expect } from '@jest/globals';
import {
  voiceDesignRequest,
  voiceDesignRequestRequest,
  voiceDesignRequestResponse,
} from '../../../../src/api/types/VoiceDesignRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceDesignRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      voiceDescription: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoGenerateText', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      loudness: -1,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit loudness', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quality', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      guidanceScale: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guidanceScale', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      seed: 0,
      shouldEnhance: true,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shouldEnhance', () => {
    const value = {
      voiceDescription: 'test-value',
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
    } as never;
    const wire = voiceDesignRequestRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceDescription', () => {
    const value = {
      voiceDescription: 42,
      text: 'test-value',
      autoGenerateText: true,
      loudness: -1,
      quality: -1,
      seed: 0,
      guidanceScale: 0,
      shouldEnhance: true,
    } as unknown;
    expect(() => voiceDesignRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
