import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentGuardrailInputRequest,
  contentGuardrailInputResponse,
} from '../../api/types/ContentGuardrailInput';
import type { ContentConfig } from './ContentConfig';
import type { ContentGuardrailInputTriggerAction } from './ContentGuardrailInputTriggerAction';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';

export const ContentGuardrailInput: core.serialization.Schema<
  ContentGuardrailInput.Raw,
  ElevenLabs.ContentGuardrailInput
> = contentGuardrailInputResponse;

export declare namespace ContentGuardrailInput {
  export interface Raw {
    execution_mode?: GuardrailExecutionMode.Raw | null;
    config?: ContentConfig.Raw | null;
    trigger_action?: ContentGuardrailInputTriggerAction.Raw | null;
  }
}
