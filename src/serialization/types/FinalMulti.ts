import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalMultiRequest, finalMultiResponse } from '../../api/types/FinalMulti';
import type { FinalMultiIsFinal } from './FinalMultiIsFinal';

export const FinalMulti: core.serialization.Schema<FinalMulti.Raw, ElevenLabs.FinalMulti> =
  finalMultiResponse;

export declare namespace FinalMulti {
  export interface Raw {
    is_final: FinalMultiIsFinal.Raw;
    context_id?: string | null;
  }
}
