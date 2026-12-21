import { describe, it, expect } from '@jest/globals';
import {
  fineTuningResponse,
  fineTuningResponseRequest,
  fineTuningResponseResponse,
} from '../../../../src/api/types/FineTuningResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FineTuningResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isAllowedToFineTune', () => {
    const value = {
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit state', () => {
    const value = {
      isAllowedToFineTune: true,
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verificationFailures', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verificationAttemptsCount', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit manualVerificationRequested', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit progress', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit datasetDurationSeconds', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verificationAttempts', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sliceIds', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit manualVerification', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxVerificationAttempts', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      nextMaxVerificationAttemptsResetUnixMs: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextMaxVerificationAttemptsResetUnixMs', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      finetuningState: {},
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit finetuningState', () => {
    const value = {
      isAllowedToFineTune: true,
      state: { key: 'not_started' },
      verificationFailures: ['test-value'],
      verificationAttemptsCount: 1,
      manualVerificationRequested: true,
      language: 'test-value',
      progress: { key: 1 },
      message: { key: 'test-value' },
      datasetDurationSeconds: 1,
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
      sliceIds: ['test-value'],
      manualVerification: {
        extraText: 'test-value',
        requestTimeUnix: 1,
        files: [
          {
            fileId: 'test-value',
            fileName: 'test-value',
            mimeType: 'test-value',
            sizeBytes: 1,
            uploadDateUnix: 1,
          },
        ],
      },
      maxVerificationAttempts: 1,
      nextMaxVerificationAttemptsResetUnixMs: 1,
    } as never;
    const wire = fineTuningResponseRequest.jsonOrThrow(value);
    const roundTripped = fineTuningResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
