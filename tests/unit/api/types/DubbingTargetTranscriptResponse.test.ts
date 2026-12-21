import { describe, it, expect } from '@jest/globals';
import {
  dubbingTargetTranscriptResponse,
  dubbingTargetTranscriptResponseRequest,
  dubbingTargetTranscriptResponseResponse,
} from '../../../../src/api/types/DubbingTargetTranscriptResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingTargetTranscriptResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      sourceLanguage: 'test-value',
      targetLanguage: 'test-value',
      segments: [
        {
          id: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          sourceText: 'test-value',
          translation: 'test-value',
        },
      ],
      revision: 1,
    } as never;
    const wire = dubbingTargetTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingTargetTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceLanguage', () => {
    const value = {
      targetLanguage: 'test-value',
      segments: [
        {
          id: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          sourceText: 'test-value',
          translation: 'test-value',
        },
      ],
      revision: 1,
    } as never;
    const wire = dubbingTargetTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingTargetTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string targetLanguage', () => {
    const value = {
      sourceLanguage: 'test-value',
      targetLanguage: 42,
      segments: [
        {
          id: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          sourceText: 'test-value',
          translation: 'test-value',
        },
      ],
      revision: 1,
    } as unknown;
    expect(() => dubbingTargetTranscriptResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
