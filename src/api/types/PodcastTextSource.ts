import * as core from '../../core';
import { PodcastTextSourceType, podcastTextSourceType } from './PodcastTextSourceType';

export interface PodcastTextSource {
  /** The type of source to create. */
  type: 'text';
  /** The text to create the podcast from. */
  text: string;
}
/**
 * zurg schema for the PodcastTextSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastTextSource: core.serialization.Schema<any, PodcastTextSource> =
  core.serialization.object({
    type: core.serialization.lazy(() => podcastTextSourceType),
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, PodcastTextSource>;
export const podcastTextSourceResponse = podcastTextSource;
export const podcastTextSourceRequest = podcastTextSource;
