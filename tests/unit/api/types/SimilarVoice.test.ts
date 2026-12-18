import { describe, it, expect } from '@jest/globals';
import {
  similarVoice,
  similarVoiceRequest,
  similarVoiceResponse,
} from '../../../../src/api/types/SimilarVoice';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SimilarVoice', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceId: 'test-value',
      name: 'test-value',
      category: 'premade',
      description: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = similarVoiceRequest.jsonOrThrow(value);
    const roundTripped = similarVoiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      voiceId: 'test-value',
      name: 'test-value',
      category: 'premade',
      previewUrl: 'test-value',
    } as never;
    const wire = similarVoiceRequest.jsonOrThrow(value);
    const roundTripped = similarVoiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previewUrl', () => {
    const value = {
      voiceId: 'test-value',
      name: 'test-value',
      category: 'premade',
      description: 'test-value',
    } as never;
    const wire = similarVoiceRequest.jsonOrThrow(value);
    const roundTripped = similarVoiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceId', () => {
    const value = {
      voiceId: 42,
      name: 'test-value',
      category: 'premade',
      description: 'test-value',
      previewUrl: 'test-value',
    } as unknown;
    expect(() => similarVoiceRequest.jsonOrThrow(value)).toThrow();
  });
});
