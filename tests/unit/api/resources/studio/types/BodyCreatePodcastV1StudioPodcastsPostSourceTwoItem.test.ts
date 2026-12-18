import { describe, it, expect } from '@jest/globals';
import {
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem,
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemRequest,
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse,
} from '../../../../../../src/api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem', () => {
  it('accepts branch: PodcastTextSource', () => {
    const value = { type: 'text', text: 'test-value' } as never;
    expect(() =>
      bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse.parseOrThrow(
        bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PodcastUrlSource', () => {
    const value = { type: 'url', url: 'test-value' } as never;
    expect(() =>
      bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse.parseOrThrow(
        bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
