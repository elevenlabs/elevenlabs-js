import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  triggeredGuardrailCommonModelRequest,
  triggeredGuardrailCommonModelResponse,
} from '../../api/types/TriggeredGuardrailCommonModel';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';
import type { GuardrailType } from './GuardrailType';
import type { TriggeredGuardrailCommonModelGuardrailDetails } from './TriggeredGuardrailCommonModelGuardrailDetails';

export const TriggeredGuardrailCommonModel: core.serialization.Schema<
  TriggeredGuardrailCommonModel.Raw,
  ElevenLabs.TriggeredGuardrailCommonModel
> = triggeredGuardrailCommonModelResponse;

export declare namespace TriggeredGuardrailCommonModel {
  export interface Raw {
    guardrail_type: GuardrailType.Raw;
    guardrail_name?: string | null;
    execution_mode?: GuardrailExecutionMode.Raw | null;
    guardrail_details?: TriggeredGuardrailCommonModelGuardrailDetails.Raw | null;
  }
}
