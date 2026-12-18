import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  finalOutputMultiRequest,
  finalOutputMultiResponse,
} from '../../api/types/FinalOutputMulti';
import type { FinalOutputMultiIsFinal } from './FinalOutputMultiIsFinal';

export const FinalOutputMulti: core.serialization.Schema<
  FinalOutputMulti.Raw,
  ElevenLabs.FinalOutputMulti
> = finalOutputMultiResponse;

export declare namespace FinalOutputMulti {
  export interface Raw {
    is_final?: FinalOutputMultiIsFinal.Raw | null;
    context_id?: string | null;
  }
}
