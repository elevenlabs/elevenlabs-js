import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initAckRequest, initAckResponse } from '../../api/types/InitAck';
import type { InitAckAuthScheme } from './InitAckAuthScheme';
import type { InitAckType } from './InitAckType';

export const InitAck: core.serialization.Schema<InitAck.Raw, ElevenLabs.InitAck> =
  initAckResponse as unknown as core.serialization.Schema<InitAck.Raw, ElevenLabs.InitAck>;

export declare namespace InitAck {
  export interface Raw {
    type: InitAckType.Raw;
    auth_scheme: InitAckAuthScheme.Raw;
    sdk_name?: string | null;
    sdk_version?: string | null;
  }
}
