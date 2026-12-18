import * as core from '../../core';

export const DubbingReleaseChannel = {
  Stable: 'stable',
  Release: 'release',
  Experimental: 'experimental',
} as const;

export type DubbingReleaseChannel =
  (typeof DubbingReleaseChannel)[keyof typeof DubbingReleaseChannel];

export const dubbingReleaseChannel: core.serialization.Schema<any, DubbingReleaseChannel> =
  core.serialization.enum_(['stable', 'release', 'experimental']);
