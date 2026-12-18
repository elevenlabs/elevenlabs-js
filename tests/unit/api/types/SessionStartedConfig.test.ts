import { describe, it, expect } from '@jest/globals';
import {
  sessionStartedConfig,
  sessionStartedConfigRequest,
  sessionStartedConfigResponse,
} from '../../../../src/api/types/SessionStartedConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SessionStartedConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numChannels', () => {
    const value = {
      sampleRate: 1,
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useMultiChannel', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secondaryLanguages', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
      useMultiChannel: true,
      audioFormat: 'pcm_8000',
      languageCode: 'test-value',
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timestampsGranularity', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
      useMultiChannel: true,
      audioFormat: 'pcm_8000',
      languageCode: 'test-value',
      secondaryLanguages: ['test-value'],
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit vadCommitStrategy', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
      useMultiChannel: true,
      audioFormat: 'pcm_8000',
      languageCode: 'test-value',
      secondaryLanguages: ['test-value'],
      timestampsGranularity: 'none',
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit vadSilenceThresholdSecs', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
      useMultiChannel: true,
      audioFormat: 'pcm_8000',
      languageCode: 'test-value',
      secondaryLanguages: ['test-value'],
      timestampsGranularity: 'none',
      vadCommitStrategy: true,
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endOfTurnThreshold', () => {
    const value = {
      sampleRate: 1,
      numChannels: 1,
      useMultiChannel: true,
      audioFormat: 'pcm_8000',
      languageCode: 'test-value',
      secondaryLanguages: ['test-value'],
      timestampsGranularity: 'none',
      vadCommitStrategy: true,
      vadSilenceThresholdSecs: 1,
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit eagerEndOfTurnThreshold', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit vadThreshold', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minSpeechDurationMs', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minSilenceDurationMs', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxTokensToRecompute', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableLogging', () => {
    const value = {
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
      includeTimestamps: true,
      includeLanguageDetection: true,
      filterBackgroundAudio: true,
      keyterms: ['test-value'],
      noVerbatim: true,
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeTimestamps', () => {
    const value = {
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
      includeLanguageDetection: true,
      filterBackgroundAudio: true,
      keyterms: ['test-value'],
      noVerbatim: true,
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeLanguageDetection', () => {
    const value = {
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
      filterBackgroundAudio: true,
      keyterms: ['test-value'],
      noVerbatim: true,
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filterBackgroundAudio', () => {
    const value = {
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
      keyterms: ['test-value'],
      noVerbatim: true,
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyterms', () => {
    const value = {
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
      noVerbatim: true,
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noVerbatim', () => {
    const value = {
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
      entityDetection: ['test-value'],
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entityDetection', () => {
    const value = {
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
      entityRedaction: ['test-value'],
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entityRedaction', () => {
    const value = {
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
      entityRedactionMode: 'test-value',
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entityRedactionMode', () => {
    const value = {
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
      keepaliveIntervalMs: 1,
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keepaliveIntervalMs', () => {
    const value = {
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
    } as never;
    const wire = sessionStartedConfigRequest.jsonOrThrow(value);
    const roundTripped = sessionStartedConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric sampleRate', () => {
    const value = {
      sampleRate: 'not-a-number',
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
    } as unknown;
    expect(() => sessionStartedConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
