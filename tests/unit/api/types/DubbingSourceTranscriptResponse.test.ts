import { describe, it, expect } from '@jest/globals';
import {
  dubbingSourceTranscriptResponse,
  dubbingSourceTranscriptResponseRequest,
  dubbingSourceTranscriptResponseResponse,
} from '../../../../src/api/types/DubbingSourceTranscriptResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingSourceTranscriptResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      language: 'test-value',
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 1,
    } as never;
    const wire = dubbingSourceTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 1,
    } as never;
    const wire = dubbingSourceTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric revision', () => {
    const value = {
      language: 'test-value',
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 'not-a-number',
    } as unknown;
    expect(() => dubbingSourceTranscriptResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
