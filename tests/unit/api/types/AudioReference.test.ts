import { describe, it, expect } from '@jest/globals';
import {
  audioReference,
  audioReferenceRequest,
  audioReferenceResponse,
} from '../../../../src/api/types/AudioReference';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AudioReference', () => {
  it('accepts branch: GenerationReference', () => {
    const value = { type: 'generation', generationId: 'test-value' } as never;
    expect(() =>
      audioReferenceResponse.parseOrThrow(audioReferenceRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: StaticAssetReference', () => {
    const value = { type: 'asset', assetId: 'test-value' } as never;
    expect(() =>
      audioReferenceResponse.parseOrThrow(audioReferenceRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: InlineAudioReference', () => {
    const value = {
      type: 'inline_base64',
      contentBase64: 'test-value',
      mimeType: 'audio/mpeg',
    } as never;
    expect(() =>
      audioReferenceResponse.parseOrThrow(audioReferenceRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
