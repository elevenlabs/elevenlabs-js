import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateKeytermsMessageType } from '../../api/types/UpdateKeytermsMessageType';

export const UpdateKeytermsMessageType: core.serialization.Schema<
  UpdateKeytermsMessageType.Raw,
  ElevenLabs.UpdateKeytermsMessageType
> = updateKeytermsMessageType;

export declare namespace UpdateKeytermsMessageType {
  export type Raw = 'update_keyterms';
}
