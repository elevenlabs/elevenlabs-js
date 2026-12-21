import * as core from '../../core';

export const InitAckType = {
  InitAck: 'init_ack',
} as const;

export type InitAckType = (typeof InitAckType)[keyof typeof InitAckType];

export const initAckType: core.serialization.Schema<any, InitAckType> =
  core.serialization.stringLiteral('init_ack');
