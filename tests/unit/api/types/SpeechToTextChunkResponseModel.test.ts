import { describe, it, expect } from '@jest/globals';
import {
  speechToTextChunkResponseModel,
  speechToTextChunkResponseModelRequest,
  speechToTextChunkResponseModelResponse,
} from '../../../../src/api/types/SpeechToTextChunkResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechToTextChunkResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalFormats', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcriptionId', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entities', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioDurationSecs', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit editedTranscript', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakerNames', () => {
    const value = {
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
    } as never;
    const wire = speechToTextChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speechToTextChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string languageCode', () => {
    const value = {
      languageCode: 42,
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    } as unknown;
    expect(() => speechToTextChunkResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
