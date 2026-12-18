import { describe, it, expect } from '@jest/globals';
import {
  sessionStarted,
  sessionStartedRequest,
  sessionStartedResponse,
} from '../../../../src/api/types/SessionStarted';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SessionStarted', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 'test-value',
      config: {
        sampleRate: 1,
        numChannels: 1,
        useMultiChannel: true,
        audioFormat: 'pcm_8000',
        languageCode: 'test-value',
        secondaryLanguages: ['test-value'],
        timestampsGranularity: 'none',
        vadCommitStrategy: true,
        vadSilenceThresholdSecs: 1,
        endOfTurnThreshold: 1,
        eagerEndOfTurnThreshold: 1,
        vadThreshold: 1,
        minSpeechDurationMs: 1,
        minSilenceDurationMs: 1,
        maxTokensToRecompute: 1,
        modelId: 'scribe_v2_realtime',
        disableLogging: true,
        includeTimestamps: true,
        includeLanguageDetection: true,
        filterBackgroundAudio: true,
        keyterms: ['test-value'],
        noVerbatim: true,
        entityDetection: ['test-value'],
        entityRedaction: ['test-value'],
        entityRedactionMode: 'test-value',
        keepaliveIntervalMs: 1,
      },
    } as never;
    const wire = sessionStartedRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      sessionId: 'test-value',
      config: {
        sampleRate: 1,
        numChannels: 1,
        useMultiChannel: true,
        audioFormat: 'pcm_8000',
        languageCode: 'test-value',
        secondaryLanguages: ['test-value'],
        timestampsGranularity: 'none',
        vadCommitStrategy: true,
        vadSilenceThresholdSecs: 1,
        endOfTurnThreshold: 1,
        eagerEndOfTurnThreshold: 1,
        vadThreshold: 1,
        minSpeechDurationMs: 1,
        minSilenceDurationMs: 1,
        maxTokensToRecompute: 1,
        modelId: 'scribe_v2_realtime',
        disableLogging: true,
        includeTimestamps: true,
        includeLanguageDetection: true,
        filterBackgroundAudio: true,
        keyterms: ['test-value'],
        noVerbatim: true,
        entityDetection: ['test-value'],
        entityRedaction: ['test-value'],
        entityRedactionMode: 'test-value',
        keepaliveIntervalMs: 1,
      },
    } as never;
    const wire = sessionStartedRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sessionId', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 42,
      config: {
        sampleRate: 1,
        numChannels: 1,
        useMultiChannel: true,
        audioFormat: 'pcm_8000',
        languageCode: 'test-value',
        secondaryLanguages: ['test-value'],
        timestampsGranularity: 'none',
        vadCommitStrategy: true,
        vadSilenceThresholdSecs: 1,
        endOfTurnThreshold: 1,
        eagerEndOfTurnThreshold: 1,
        vadThreshold: 1,
        minSpeechDurationMs: 1,
        minSilenceDurationMs: 1,
        maxTokensToRecompute: 1,
        modelId: 'scribe_v2_realtime',
        disableLogging: true,
        includeTimestamps: true,
        includeLanguageDetection: true,
        filterBackgroundAudio: true,
        keyterms: ['test-value'],
        noVerbatim: true,
        entityDetection: ['test-value'],
        entityRedaction: ['test-value'],
        entityRedactionMode: 'test-value',
        keepaliveIntervalMs: 1,
      },
    } as unknown;
    expect(() => sessionStartedRequest.jsonOrThrow(value)).toThrow();
  });
});
