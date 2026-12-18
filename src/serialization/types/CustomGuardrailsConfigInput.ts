import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailsConfigInputRequest,
  customGuardrailsConfigInputResponse,
} from '../../api/types/CustomGuardrailsConfigInput';
import type { CustomGuardrailConfig } from './CustomGuardrailConfig';

export const CustomGuardrailsConfigInput: core.serialization.Schema<
  CustomGuardrailsConfigInput.Raw,
  ElevenLabs.CustomGuardrailsConfigInput
> = customGuardrailsConfigInputResponse;

export declare namespace CustomGuardrailsConfigInput {
  export interface Raw {
    configs?: CustomGuardrailConfig.Raw[] | null;
  }
}
