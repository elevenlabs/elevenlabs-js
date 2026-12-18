import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailOutputRequest,
  customGuardrailOutputResponse,
} from '../../api/types/CustomGuardrailOutput';
import type { CustomGuardrailsConfigOutput } from './CustomGuardrailsConfigOutput';

export const CustomGuardrailOutput: core.serialization.Schema<
  CustomGuardrailOutput.Raw,
  ElevenLabs.CustomGuardrailOutput
> = customGuardrailOutputResponse;

export declare namespace CustomGuardrailOutput {
  export interface Raw {
    config?: CustomGuardrailsConfigOutput.Raw | null;
  }
}
