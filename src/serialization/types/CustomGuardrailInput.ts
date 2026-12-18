import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailInputRequest,
  customGuardrailInputResponse,
} from '../../api/types/CustomGuardrailInput';
import type { CustomGuardrailsConfigInput } from './CustomGuardrailsConfigInput';

export const CustomGuardrailInput: core.serialization.Schema<
  CustomGuardrailInput.Raw,
  ElevenLabs.CustomGuardrailInput
> = customGuardrailInputResponse;

export declare namespace CustomGuardrailInput {
  export interface Raw {
    config?: CustomGuardrailsConfigInput.Raw | null;
  }
}
