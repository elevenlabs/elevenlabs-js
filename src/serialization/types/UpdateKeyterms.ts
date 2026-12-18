import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateKeytermsRequest, updateKeytermsResponse } from '../../api/types/UpdateKeyterms';
import type { UpdateKeytermsMessageType } from './UpdateKeytermsMessageType';

export const UpdateKeyterms: core.serialization.Schema<
  UpdateKeyterms.Raw,
  ElevenLabs.UpdateKeyterms
> = updateKeytermsResponse;

export declare namespace UpdateKeyterms {
  export interface Raw {
    message_type: UpdateKeytermsMessageType.Raw;
    keyterms: string[];
  }
}
