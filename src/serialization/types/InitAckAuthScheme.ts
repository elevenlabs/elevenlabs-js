import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initAckAuthScheme } from '../../api/types/InitAckAuthScheme';

export const InitAckAuthScheme: core.serialization.Schema<
  InitAckAuthScheme.Raw,
  ElevenLabs.InitAckAuthScheme
> = initAckAuthScheme;

export declare namespace InitAckAuthScheme {
  export type Raw = 'ml-dsa-44' | 'hs256' | 'none';
}
