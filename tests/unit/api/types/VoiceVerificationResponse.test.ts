import { describe, it, expect } from '@jest/globals';
import {
  voiceVerificationResponse,
  voiceVerificationResponseRequest,
  voiceVerificationResponseResponse,
} from '../../../../src/api/types/VoiceVerificationResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceVerificationResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      requiresVerification: true,
      isVerified: true,
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      language: 'test-value',
      verificationAttempts: [
        {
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
        },
      ],
    } as never;
    const wire = voiceVerificationResponseRequest.jsonOrThrow(value);
    const roundTripped = voiceVerificationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      requiresVerification: true,
      isVerified: true,
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      verificationAttempts: [
        {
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
        },
      ],
    } as never;
    const wire = voiceVerificationResponseRequest.jsonOrThrow(value);
    const roundTripped = voiceVerificationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verificationAttempts', () => {
    const value = {
      requiresVerification: true,
      isVerified: true,
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      language: 'test-value',
    } as never;
    const wire = voiceVerificationResponseRequest.jsonOrThrow(value);
    const roundTripped = voiceVerificationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric verificationAttemptsCount', () => {
    const value = {
      requiresVerification: true,
      isVerified: true,
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 'not-a-number',
      language: 'test-value',
      verificationAttempts: [
        {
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
        },
      ],
    } as unknown;
    expect(() => voiceVerificationResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
