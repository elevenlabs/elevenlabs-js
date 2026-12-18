import { describe, it, expect } from '@jest/globals';
import {
  chapterContentBlockResponseModelNodesItem,
  chapterContentBlockResponseModelNodesItemRequest,
  chapterContentBlockResponseModelNodesItemResponse,
} from '../../../../src/api/types/ChapterContentBlockResponseModelNodesItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChapterContentBlockResponseModelNodesItem', () => {
  it('accepts branch: ChapterContentBlockTtsNodeResponseModel', () => {
    const value = {
      projectVoiceRefId: 'test-value',
      text: 'test-value',
      voiceId: 'test-value',
      type: 'tts_node',
    } as never;
    expect(() =>
      chapterContentBlockResponseModelNodesItemResponse.parseOrThrow(
        chapterContentBlockResponseModelNodesItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ChapterContentBlockExtendableNodeResponseModel', () => {
    const value = { type: '_other' } as never;
    expect(() =>
      chapterContentBlockResponseModelNodesItemResponse.parseOrThrow(
        chapterContentBlockResponseModelNodesItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
