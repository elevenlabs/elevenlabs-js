import { describe, it, expect } from '@jest/globals';
import {
  bodyCreatePodcastV1StudioPodcastsPostMode,
  bodyCreatePodcastV1StudioPodcastsPostModeRequest,
  bodyCreatePodcastV1StudioPodcastsPostModeResponse,
} from '../../../../../../src/api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostMode';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreatePodcastV1StudioPodcastsPostMode', () => {
  it('accepts branch: PodcastConversationMode', () => {
    const value = {
      conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
      type: 'conversation',
    } as never;
    expect(() =>
      bodyCreatePodcastV1StudioPodcastsPostModeResponse.parseOrThrow(
        bodyCreatePodcastV1StudioPodcastsPostModeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PodcastBulletinMode', () => {
    const value = { bulletin: { hostVoiceId: 'test-value' }, type: 'bulletin' } as never;
    expect(() =>
      bodyCreatePodcastV1StudioPodcastsPostModeResponse.parseOrThrow(
        bodyCreatePodcastV1StudioPodcastsPostModeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
