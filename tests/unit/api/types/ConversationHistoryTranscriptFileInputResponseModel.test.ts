import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptFileInputResponseModel,
  conversationHistoryTranscriptFileInputResponseModelRequest,
  conversationHistoryTranscriptFileInputResponseModelResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptFileInputResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptFileInputResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      fileId: 'test-value',
      originalFilename: 'test-value',
      mimeType: 'test-value',
      fileUrl: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptFileInputResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptFileInputResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string fileId', () => {
    const value = {
      fileId: 42,
      originalFilename: 'test-value',
      mimeType: 'test-value',
      fileUrl: 'test-value',
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptFileInputResponseModelRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
