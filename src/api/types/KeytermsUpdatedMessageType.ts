import * as core from '../../core';

export const KeytermsUpdatedMessageType = {
  KeytermsUpdated: 'keyterms_updated',
} as const;

export type KeytermsUpdatedMessageType =
  (typeof KeytermsUpdatedMessageType)[keyof typeof KeytermsUpdatedMessageType];

export const keytermsUpdatedMessageType: core.serialization.Schema<
  any,
  KeytermsUpdatedMessageType
> = core.serialization.stringLiteral('keyterms_updated');
