import * as core from '../../core';

export const UpdateKeytermsMessageType = {
  UpdateKeyterms: 'update_keyterms',
} as const;

export type UpdateKeytermsMessageType =
  (typeof UpdateKeytermsMessageType)[keyof typeof UpdateKeytermsMessageType];

export const updateKeytermsMessageType: core.serialization.Schema<any, UpdateKeytermsMessageType> =
  core.serialization.stringLiteral('update_keyterms');
