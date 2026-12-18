import * as core from '../../../../core';
import { PodcastTextSource, podcastTextSource } from '../../../types/PodcastTextSource';
import { PodcastUrlSource, podcastUrlSource } from '../../../types/PodcastUrlSource';
import {
  BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem,
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem,
} from './BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem';

/**
 * The source content for the Podcast.
 */
export type BodyCreatePodcastV1StudioPodcastsPostSource =
  | PodcastTextSource
  | PodcastUrlSource
  | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem[];

export const bodyCreatePodcastV1StudioPodcastsPostSource: core.serialization.Schema<
  any,
  BodyCreatePodcastV1StudioPodcastsPostSource
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => podcastTextSource),
  core.serialization.lazy(() => podcastUrlSource),
  core.serialization.list(
    core.serialization.lazy(() => bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem),
  ),
]);
export const bodyCreatePodcastV1StudioPodcastsPostSourceResponse =
  bodyCreatePodcastV1StudioPodcastsPostSource;
export const bodyCreatePodcastV1StudioPodcastsPostSourceRequest =
  bodyCreatePodcastV1StudioPodcastsPostSource;
