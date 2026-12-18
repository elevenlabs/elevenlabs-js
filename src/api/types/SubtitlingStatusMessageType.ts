import * as core from '../../core';

export const SubtitlingStatusMessageType = {
  Status: 'status',
} as const;

export type SubtitlingStatusMessageType =
  (typeof SubtitlingStatusMessageType)[keyof typeof SubtitlingStatusMessageType];

export const subtitlingStatusMessageType: core.serialization.Schema<
  any,
  SubtitlingStatusMessageType
> = core.serialization.stringLiteral('status');
