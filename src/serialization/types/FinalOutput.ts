import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalOutputRequest, finalOutputResponse } from '../../api/types/FinalOutput';
import type { FinalOutputIsFinal } from './FinalOutputIsFinal';

export const FinalOutput: core.serialization.Schema<FinalOutput.Raw, ElevenLabs.FinalOutput> =
  finalOutputResponse;

export declare namespace FinalOutput {
  export interface Raw {
    is_final?: FinalOutputIsFinal.Raw | null;
  }
}
