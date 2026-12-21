import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailsConfigOutputRequest,
  customGuardrailsConfigOutputResponse,
} from '../../api/types/CustomGuardrailsConfigOutput';
import type { CustomGuardrailConfig } from './CustomGuardrailConfig';

export const CustomGuardrailsConfigOutput: core.serialization.Schema<
  CustomGuardrailsConfigOutput.Raw,
  ElevenLabs.CustomGuardrailsConfigOutput
> = customGuardrailsConfigOutputResponse;

export declare namespace CustomGuardrailsConfigOutput {
  export interface Raw {
    configs?: CustomGuardrailConfig.Raw[] | null;
  }
}
