import * as core from '../../core';

export const PodcastTextSourceType = {
  Text: 'text',
} as const;

export type PodcastTextSourceType =
  (typeof PodcastTextSourceType)[keyof typeof PodcastTextSourceType];

export const podcastTextSourceType: core.serialization.Schema<any, PodcastTextSourceType> =
  core.serialization.stringLiteral('text');
