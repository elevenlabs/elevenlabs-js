import { describe, it, expect } from '@jest/globals';
import {
  voiceDesignPreviewResponse,
  voiceDesignPreviewResponseRequest,
  voiceDesignPreviewResponseResponse,
} from '../../../../src/api/types/VoiceDesignPreviewResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceDesignPreviewResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      previews: [
        {
          audioBase64: 'test-value',
          generatedVoiceId: 'test-value',
          mediaType: 'test-value',
          durationSecs: 1,
          language: 'test-value',
        },
      ],
      text: 'test-value',
    } as never;
    const wire = voiceDesignPreviewResponseRequest.jsonOrThrow(value);
    const roundTripped = voiceDesignPreviewResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      previews: [
        {
          audioBase64: 'test-value',
          generatedVoiceId: 'test-value',
          mediaType: 'test-value',
          durationSecs: 1,
          language: 'test-value',
        },
      ],
      text: 42,
    } as unknown;
    expect(() => voiceDesignPreviewResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
