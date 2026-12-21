import { describe, it, expect } from '@jest/globals';
import {
  verificationAttemptResponse,
  verificationAttemptResponseRequest,
  verificationAttemptResponseResponse,
} from '../../../../src/api/types/VerificationAttemptResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VerificationAttemptResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      dateUnix: 1,
      accepted: true,
      similarity: 1,
      levenshteinDistance: 1,
      recording: {
        recordingId: 'test-value',
        mimeType: 'test-value',
        sizeBytes: 1,
        uploadDateUnix: 1,
        transcription: 'test-value',
      },
    } as never;
    const wire = verificationAttemptResponseRequest.jsonOrThrow(value);
    const roundTripped = verificationAttemptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit recording', () => {
    const value = {
      text: 'test-value',
      dateUnix: 1,
      accepted: true,
      similarity: 1,
      levenshteinDistance: 1,
    } as never;
    const wire = verificationAttemptResponseRequest.jsonOrThrow(value);
    const roundTripped = verificationAttemptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      dateUnix: 1,
      accepted: true,
      similarity: 1,
      levenshteinDistance: 1,
      recording: {
        recordingId: 'test-value',
        mimeType: 'test-value',
        sizeBytes: 1,
        uploadDateUnix: 1,
        transcription: 'test-value',
      },
    } as unknown;
    expect(() => verificationAttemptResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
