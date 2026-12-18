import { describe, it, expect } from '@jest/globals';
import {
  speechToTextChunkResponseModelEditedTranscript,
  speechToTextChunkResponseModelEditedTranscriptRequest,
  speechToTextChunkResponseModelEditedTranscriptResponse,
} from '../../../../src/api/types/SpeechToTextChunkResponseModelEditedTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechToTextChunkResponseModelEditedTranscript', () => {
  it('accepts branch: EditedTranscriptResponse', () => {
    const value = { kind: 'transcript', text: 'test-value', editedText: 'test-value' } as never;
    expect(() =>
      speechToTextChunkResponseModelEditedTranscriptResponse.parseOrThrow(
        speechToTextChunkResponseModelEditedTranscriptRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranscriptEditError', () => {
    const value = { kind: 'error', errorType: 'edit_failed', message: 'test-value' } as never;
    expect(() =>
      speechToTextChunkResponseModelEditedTranscriptResponse.parseOrThrow(
        speechToTextChunkResponseModelEditedTranscriptRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
