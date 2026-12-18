import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  moderationGuardrailOutputRequest,
  moderationGuardrailOutputResponse,
} from '../../api/types/ModerationGuardrailOutput';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';
import type { ModerationConfig } from './ModerationConfig';

export const ModerationGuardrailOutput: core.serialization.Schema<
  ModerationGuardrailOutput.Raw,
  ElevenLabs.ModerationGuardrailOutput
> = moderationGuardrailOutputResponse;

export declare namespace ModerationGuardrailOutput {
  export interface Raw {
    execution_mode?: GuardrailExecutionMode.Raw | null;
    config?: ModerationConfig.Raw | null;
  }
}
