import * as core from '../../core';

export const DubbingStatusStatus = {
  Started: 'started',
  Stopped: 'stopped',
} as const;

export type DubbingStatusStatus = (typeof DubbingStatusStatus)[keyof typeof DubbingStatusStatus];

export const dubbingStatusStatus: core.serialization.Schema<any, DubbingStatusStatus> =
  core.serialization.enum_(['started', 'stopped']);
