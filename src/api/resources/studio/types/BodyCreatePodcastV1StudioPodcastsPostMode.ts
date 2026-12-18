import * as core from '../../../../core';
import {
  PodcastConversationMode as _PodcastConversationMode,
  podcastConversationMode,
} from '../../../types/PodcastConversationMode';
import {
  PodcastBulletinMode as _PodcastBulletinMode,
  podcastBulletinMode,
} from '../../../types/PodcastBulletinMode';

/**
 * The type of podcast to generate. Can be 'conversation', an interaction between two voices, or 'bulletin', a monologue.
 */
export type BodyCreatePodcastV1StudioPodcastsPostMode =
  | BodyCreatePodcastV1StudioPodcastsPostMode.Conversation
  | BodyCreatePodcastV1StudioPodcastsPostMode.Bulletin;

export namespace BodyCreatePodcastV1StudioPodcastsPostMode {
  export interface Conversation extends _PodcastConversationMode {
    type: 'conversation';
  }
  export interface Bulletin extends _PodcastBulletinMode {
    type: 'bulletin';
  }
}

export const bodyCreatePodcastV1StudioPodcastsPostMode: core.serialization.Schema<
  any,
  BodyCreatePodcastV1StudioPodcastsPostMode
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  conversation: core.serialization.lazyObject(
    () => podcastConversationMode as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  bulletin: core.serialization.lazyObject(
    () => podcastBulletinMode as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const bodyCreatePodcastV1StudioPodcastsPostModeResponse =
  bodyCreatePodcastV1StudioPodcastsPostMode;
export const bodyCreatePodcastV1StudioPodcastsPostModeRequest =
  bodyCreatePodcastV1StudioPodcastsPostMode;
