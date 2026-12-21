import * as core from '../../core';

export const FirstMessageMode = {
  Interruptible: 'interruptible',
  Uninterruptible: 'uninterruptible',
  RecordingNotice: 'recording_notice',
} as const;

export type FirstMessageMode = (typeof FirstMessageMode)[keyof typeof FirstMessageMode];

export const firstMessageMode: core.serialization.Schema<any, FirstMessageMode> =
  core.serialization.enum_(['interruptible', 'uninterruptible', 'recording_notice']);
