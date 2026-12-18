import { describe, it, expect } from '@jest/globals';
import {
  multichannelSpeechToTextResponseModel,
  multichannelSpeechToTextResponseModelRequest,
  multichannelSpeechToTextResponseModelResponse,
} from '../../../../src/api/types/MultichannelSpeechToTextResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MultichannelSpeechToTextResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      transcripts: [
        {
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
        },
      ],
      transcriptionId: 'test-value',
      audioDurationSecs: 1,
    } as never;
    const wire = multichannelSpeechToTextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = multichannelSpeechToTextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcriptionId', () => {
    const value = {
      transcripts: [
        {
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
        },
      ],
      audioDurationSecs: 1,
    } as never;
    const wire = multichannelSpeechToTextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = multichannelSpeechToTextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioDurationSecs', () => {
    const value = {
      transcripts: [
        {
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
        },
      ],
      transcriptionId: 'test-value',
    } as never;
    const wire = multichannelSpeechToTextResponseModelRequest.jsonOrThrow(value);
    const roundTripped = multichannelSpeechToTextResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
