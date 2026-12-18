import * as core from '../../core';

export const PodcastUrlSourceType = {
  Url: 'url',
} as const;

export type PodcastUrlSourceType = (typeof PodcastUrlSourceType)[keyof typeof PodcastUrlSourceType];

export const podcastUrlSourceType: core.serialization.Schema<any, PodcastUrlSourceType> =
  core.serialization.stringLiteral('url');
