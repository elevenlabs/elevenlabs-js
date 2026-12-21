import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentGuardrailOutputRequest,
  contentGuardrailOutputResponse,
} from '../../api/types/ContentGuardrailOutput';
import type { ContentConfig } from './ContentConfig';
import type { ContentGuardrailOutputTriggerAction } from './ContentGuardrailOutputTriggerAction';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';

export const ContentGuardrailOutput: core.serialization.Schema<
  ContentGuardrailOutput.Raw,
  ElevenLabs.ContentGuardrailOutput
> = contentGuardrailOutputResponse;

export declare namespace ContentGuardrailOutput {
  export interface Raw {
    execution_mode?: GuardrailExecutionMode.Raw | null;
    config?: ContentConfig.Raw | null;
    trigger_action?: ContentGuardrailOutputTriggerAction.Raw | null;
  }
}
