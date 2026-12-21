import * as core from '../../core';

export const PongType = {
  Pong: 'pong',
} as const;

export type PongType = (typeof PongType)[keyof typeof PongType];

export const pongType: core.serialization.Schema<any, PongType> =
  core.serialization.stringLiteral('pong');
