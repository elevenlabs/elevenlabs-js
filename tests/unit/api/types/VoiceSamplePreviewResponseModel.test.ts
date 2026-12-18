import { describe, it, expect } from '@jest/globals';
import {
  voiceSamplePreviewResponseModel,
  voiceSamplePreviewResponseModelRequest,
  voiceSamplePreviewResponseModelResponse,
} from '../../../../src/api/types/VoiceSamplePreviewResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceSamplePreviewResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      audioBase64: 'test-value',
      voiceId: 'test-value',
      sampleId: 'test-value',
      mediaType: 'test-value',
      durationSecs: 1,
    } as never;
    const wire = voiceSamplePreviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSamplePreviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSecs', () => {
    const value = {
      audioBase64: 'test-value',
      voiceId: 'test-value',
      sampleId: 'test-value',
      mediaType: 'test-value',
    } as never;
    const wire = voiceSamplePreviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSamplePreviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audioBase64', () => {
    const value = {
      audioBase64: 42,
      voiceId: 'test-value',
      sampleId: 'test-value',
      mediaType: 'test-value',
      durationSecs: 1,
    } as unknown;
    expect(() => voiceSamplePreviewResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
