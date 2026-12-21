import * as core from '../../core';

export const AsrQuality = {
  High: 'high',
} as const;

export type AsrQuality = (typeof AsrQuality)[keyof typeof AsrQuality];

export const asrQuality: core.serialization.Schema<any, AsrQuality> =
  core.serialization.stringLiteral('high');
