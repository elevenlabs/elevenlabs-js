import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalRequest, finalResponse } from '../../api/types/Final';
import type { FinalIsFinal } from './FinalIsFinal';

export const Final: core.serialization.Schema<Final.Raw, ElevenLabs.Final> = finalResponse;

export declare namespace Final {
  export interface Raw {
    is_final: FinalIsFinal.Raw;
  }
}
