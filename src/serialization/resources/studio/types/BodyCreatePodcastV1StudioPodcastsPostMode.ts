import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreatePodcastV1StudioPodcastsPostModeRequest,
  bodyCreatePodcastV1StudioPodcastsPostModeResponse,
} from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostMode';
import type { PodcastBulletinMode as _PodcastBulletinMode } from '../../../types/PodcastBulletinMode';
import type { PodcastConversationMode as _PodcastConversationMode } from '../../../types/PodcastConversationMode';

export const BodyCreatePodcastV1StudioPodcastsPostMode: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPostMode.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPostMode
> = bodyCreatePodcastV1StudioPodcastsPostModeResponse;

export declare namespace BodyCreatePodcastV1StudioPodcastsPostMode {
  export type Raw =
    | BodyCreatePodcastV1StudioPodcastsPostMode.Conversation
    | BodyCreatePodcastV1StudioPodcastsPostMode.Bulletin;

  export interface Conversation extends _PodcastConversationMode.Raw {
    type: 'conversation';
  }
  export interface Bulletin extends _PodcastBulletinMode.Raw {
    type: 'bulletin';
  }
}
