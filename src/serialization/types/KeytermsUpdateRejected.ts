import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  keytermsUpdateRejectedRequest,
  keytermsUpdateRejectedResponse,
} from '../../api/types/KeytermsUpdateRejected';
import type { KeytermsUpdateRejectedMessageType } from './KeytermsUpdateRejectedMessageType';
import type { KeytermsUpdateRejectedReason } from './KeytermsUpdateRejectedReason';

export const KeytermsUpdateRejected: core.serialization.Schema<
  KeytermsUpdateRejected.Raw,
  ElevenLabs.KeytermsUpdateRejected
> = keytermsUpdateRejectedResponse;

export declare namespace KeytermsUpdateRejected {
  export interface Raw {
    message_type?: KeytermsUpdateRejectedMessageType.Raw | null;
    channel_index?: number | null;
    reason: KeytermsUpdateRejectedReason.Raw;
    detail: string;
  }
}
