import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { keytermsUpdateRejectedMessageType } from '../../api/types/KeytermsUpdateRejectedMessageType';

export const KeytermsUpdateRejectedMessageType: core.serialization.Schema<
  KeytermsUpdateRejectedMessageType.Raw,
  ElevenLabs.KeytermsUpdateRejectedMessageType
> = keytermsUpdateRejectedMessageType;

export declare namespace KeytermsUpdateRejectedMessageType {
  export type Raw = 'keyterms_update_rejected';
}
