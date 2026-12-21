import * as core from '../../core';

export const PingType = {
  Ping: 'ping',
} as const;

export type PingType = (typeof PingType)[keyof typeof PingType];

export const pingType: core.serialization.Schema<any, PingType> =
  core.serialization.stringLiteral('ping');
