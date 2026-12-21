import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { keytermsUpdatedMessageType } from '../../api/types/KeytermsUpdatedMessageType';

export const KeytermsUpdatedMessageType: core.serialization.Schema<
  KeytermsUpdatedMessageType.Raw,
  ElevenLabs.KeytermsUpdatedMessageType
> = keytermsUpdatedMessageType;

export declare namespace KeytermsUpdatedMessageType {
  export type Raw = 'keyterms_updated';
}
