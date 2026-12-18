import { describe, it, expect } from '@jest/globals';
import {
  verifiedVoiceLanguageResponseModel,
  verifiedVoiceLanguageResponseModelRequest,
  verifiedVoiceLanguageResponseModelResponse,
} from '../../../../src/api/types/VerifiedVoiceLanguageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VerifiedVoiceLanguageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      language: 'test-value',
      modelId: 'test-value',
      accent: 'test-value',
      locale: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = verifiedVoiceLanguageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = verifiedVoiceLanguageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accent', () => {
    const value = {
      language: 'test-value',
      modelId: 'test-value',
      locale: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = verifiedVoiceLanguageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = verifiedVoiceLanguageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locale', () => {
    const value = {
      language: 'test-value',
      modelId: 'test-value',
      accent: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = verifiedVoiceLanguageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = verifiedVoiceLanguageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previewUrl', () => {
    const value = {
      language: 'test-value',
      modelId: 'test-value',
      accent: 'test-value',
      locale: 'test-value',
    } as never;
    const wire = verifiedVoiceLanguageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = verifiedVoiceLanguageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string language', () => {
    const value = {
      language: 42,
      modelId: 'test-value',
      accent: 'test-value',
      locale: 'test-value',
      previewUrl: 'test-value',
    } as unknown;
    expect(() => verifiedVoiceLanguageResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
