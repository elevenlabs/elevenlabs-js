import * as core from '../../../../core';
import {
  PodcastTextSource as _PodcastTextSource,
  podcastTextSource,
} from '../../../types/PodcastTextSource';
import {
  PodcastUrlSource as _PodcastUrlSource,
  podcastUrlSource,
} from '../../../types/PodcastUrlSource';

export type BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem =
  | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Text
  | BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem.Url;

export namespace BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem {
  export interface Text extends _PodcastTextSource {
    type: 'text';
  }
  export interface Url extends _PodcastUrlSource {
    type: 'url';
  }
}

export const bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem: core.serialization.Schema<
  any,
  BodyCreatePodcastV1StudioPodcastsPostSourceTwoItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => podcastTextSource as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  url: core.serialization.lazyObject(
    () => podcastUrlSource as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemResponse =
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem;
export const bodyCreatePodcastV1StudioPodcastsPostSourceTwoItemRequest =
  bodyCreatePodcastV1StudioPodcastsPostSourceTwoItem;
