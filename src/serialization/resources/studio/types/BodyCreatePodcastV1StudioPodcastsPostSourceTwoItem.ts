import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemRequest,
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse,
} from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem';
import type { PodcastTextSource as _PodcastTextSource } from '../../../types/PodcastTextSource';
import type { PodcastUrlSource as _PodcastUrlSource } from '../../../types/PodcastUrlSource';

export const BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem
> = bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse;

export declare namespace BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem {
  export type Raw =
    | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Text
    | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Url;

  export interface Text extends _PodcastTextSource.Raw {
    type: 'text';
  }
  export interface Url extends _PodcastUrlSource.Raw {
    type: 'url';
  }
}
