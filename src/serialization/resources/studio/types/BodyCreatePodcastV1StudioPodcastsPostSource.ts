import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreatePodcastV1StudioPodcastsPostSourceRequest,
  bodyCreatePodcastV1StudioPodcastsPostSourceResponse,
} from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostSource';
import type { PodcastTextSource } from '../../../types/PodcastTextSource';
import type { PodcastUrlSource } from '../../../types/PodcastUrlSource';
import type { BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem } from './BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem';

export const BodyCreatePodcastV1StudioPodcastsPostSource: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPostSource.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPostSource
> = bodyCreatePodcastV1StudioPodcastsPostSourceResponse;

export declare namespace BodyCreatePodcastV1StudioPodcastsPostSource {
  export type Raw =
    | PodcastTextSource.Raw
    | PodcastUrlSource.Raw
    | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Raw[];
}
