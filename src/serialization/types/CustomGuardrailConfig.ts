import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailConfigRequest,
  customGuardrailConfigResponse,
} from '../../api/types/CustomGuardrailConfig';
import type { CustomGuardrailConfigModel } from './CustomGuardrailConfigModel';
import type { CustomGuardrailConfigTriggerAction } from './CustomGuardrailConfigTriggerAction';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';
import type { LlmServiceTier } from './LlmServiceTier';

export const CustomGuardrailConfig: core.serialization.Schema<
  CustomGuardrailConfig.Raw,
  ElevenLabs.CustomGuardrailConfig
> = customGuardrailConfigResponse;

export declare namespace CustomGuardrailConfig {
  export interface Raw {
    is_enabled?: boolean | null;
    name: string;
    prompt: string;
    execution_mode?: GuardrailExecutionMode.Raw | null;
    model?: CustomGuardrailConfigModel.Raw | null;
    service_tier?: LlmServiceTier.Raw | null;
    history_message_count?: number | null;
    trigger_action?: CustomGuardrailConfigTriggerAction.Raw | null;
    include_rationale?: boolean | null;
    evaluate_full_response_only?: boolean | null;
  }
}
