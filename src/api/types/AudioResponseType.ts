import * as core from '../../core';

export const AudioResponseType = {
  Audio: 'audio',
} as const;

export type AudioResponseType = (typeof AudioResponseType)[keyof typeof AudioResponseType];

export const audioResponseType: core.serialization.Schema<any, AudioResponseType> =
  core.serialization.stringLiteral('audio');
