import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initAckType } from '../../api/types/InitAckType';

export const InitAckType: core.serialization.Schema<InitAckType.Raw, ElevenLabs.InitAckType> =
  initAckType;

export declare namespace InitAckType {
  export type Raw = 'init_ack';
}
