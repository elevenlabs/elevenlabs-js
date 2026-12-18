import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { keytermsUpdatedRequest, keytermsUpdatedResponse } from '../../api/types/KeytermsUpdated';
import type { KeytermsUpdatedMessageType } from './KeytermsUpdatedMessageType';

export const KeytermsUpdated: core.serialization.Schema<
  KeytermsUpdated.Raw,
  ElevenLabs.KeytermsUpdated
> = keytermsUpdatedResponse;

export declare namespace KeytermsUpdated {
  export interface Raw {
    message_type?: KeytermsUpdatedMessageType.Raw | null;
    channel_index?: number | null;
    keyterm_count: number;
  }
}
