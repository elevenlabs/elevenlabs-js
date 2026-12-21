import * as core from '../../core';

export const KeytermsUpdateRejectedMessageType = {
  KeytermsUpdateRejected: 'keyterms_update_rejected',
} as const;

export type KeytermsUpdateRejectedMessageType =
  (typeof KeytermsUpdateRejectedMessageType)[keyof typeof KeytermsUpdateRejectedMessageType];

export const keytermsUpdateRejectedMessageType: core.serialization.Schema<
  any,
  KeytermsUpdateRejectedMessageType
> = core.serialization.stringLiteral('keyterms_update_rejected');
