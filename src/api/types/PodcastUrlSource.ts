import * as core from '../../core';
import { PodcastUrlSourceType, podcastUrlSourceType } from './PodcastUrlSourceType';

export interface PodcastUrlSource {
  /** The type of source to create. */
  type: 'url';
  /** The URL to create the podcast from. */
  url: string;
}
/**
 * zurg schema for the PodcastUrlSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastUrlSource: core.serialization.Schema<any, PodcastUrlSource> =
  core.serialization.object({
    type: core.serialization.lazy(() => podcastUrlSourceType),
    url: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, PodcastUrlSource>;
export const podcastUrlSourceResponse = podcastUrlSource;
export const podcastUrlSourceRequest = podcastUrlSource;
