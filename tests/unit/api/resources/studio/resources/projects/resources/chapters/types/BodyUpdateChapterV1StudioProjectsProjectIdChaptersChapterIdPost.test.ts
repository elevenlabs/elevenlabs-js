import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost,
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest,
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse,
} from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/chapters/types/BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      content: {
        blocks: [
          {
            nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
            blockId: 'test-value',
          },
        ],
      },
    } as never;
    const wire =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      content: {
        blocks: [
          {
            nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
            blockId: 'test-value',
          },
        ],
      },
    } as never;
    const wire =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = { name: 'test-value' } as never;
    const wire =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
