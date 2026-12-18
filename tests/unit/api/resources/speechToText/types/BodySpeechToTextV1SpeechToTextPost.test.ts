import { describe, it, expect } from '@jest/globals';
import {
  bodySpeechToTextV1SpeechToTextPost,
  bodySpeechToTextV1SpeechToTextPostRequest,
  bodySpeechToTextV1SpeechToTextPostResponse,
} from '../../../../../../src/api/resources/speechToText/types/BodySpeechToTextV1SpeechToTextPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySpeechToTextV1SpeechToTextPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      modelId: 'test-value',
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secondaryLanguageCodes', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numbersFormat', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcriptEdit', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tagAudioEvents', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numSpeakers', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timestampsGranularity', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit diarize', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit diarizationThreshold', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalFormats', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileFormat', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceUrl', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhookId', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit temperature', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useMultiChannel', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit multichannelOutputStyle', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhookMetadata', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entityDetection', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noVerbatim', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useSpeakerLibrary', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit detectSpeakerRoles', () => {
    const value = {
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as never;
    const wire = bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value);
    const roundTripped = bodySpeechToTextV1SpeechToTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string modelId', () => {
    const value = {
      modelId: 42,
      file: new ArrayBuffer(0),
      languageCode: 'test-value',
      secondaryLanguageCodes: ['test-value'],
      numbersFormat: 'digits',
      transcriptEdit: 'test-value',
      tagAudioEvents: true,
      numSpeakers: 1,
      timestampsGranularity: 'none',
      diarize: true,
      diarizationThreshold: 0.1,
      additionalFormats: [
        {
          includeSpeakers: true,
          includeTimestamps: true,
          format: 'segmented_json',
          segmentOnSilenceLongerThanS: 1,
          maxSegmentDurationS: 1,
          maxSegmentChars: 1,
        },
      ],
      fileFormat: 'pcm_s16le_16',
      sourceUrl: 'test-value',
      webhook: true,
      webhookId: 'test-value',
      temperature: 0,
      seed: 0,
      useMultiChannel: true,
      multichannelOutputStyle: 'separate',
      webhookMetadata: 'test-value',
      entityDetection: 'test-value',
      noVerbatim: true,
      useSpeakerLibrary: true,
      detectSpeakerRoles: true,
      inferSpeakerNames: true,
      entityRedaction: 'test-value',
      entityRedactionMode: 'test-value',
      keyterms: ['test-value'],
    } as unknown;
    expect(() => bodySpeechToTextV1SpeechToTextPostRequest.jsonOrThrow(value)).toThrow();
  });
});
