import * as core from '../../core';

export const DubbingStatusMessageType = {
  Status: 'status',
} as const;

export type DubbingStatusMessageType =
  (typeof DubbingStatusMessageType)[keyof typeof DubbingStatusMessageType];

export const dubbingStatusMessageType: core.serialization.Schema<any, DubbingStatusMessageType> =
  core.serialization.stringLiteral('status');
