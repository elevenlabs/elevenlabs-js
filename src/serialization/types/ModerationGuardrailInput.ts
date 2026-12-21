import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  moderationGuardrailInputRequest,
  moderationGuardrailInputResponse,
} from '../../api/types/ModerationGuardrailInput';
import type { GuardrailExecutionMode } from './GuardrailExecutionMode';
import type { ModerationConfig } from './ModerationConfig';

export const ModerationGuardrailInput: core.serialization.Schema<
  ModerationGuardrailInput.Raw,
  ElevenLabs.ModerationGuardrailInput
> = moderationGuardrailInputResponse;

export declare namespace ModerationGuardrailInput {
  export interface Raw {
    execution_mode?: GuardrailExecutionMode.Raw | null;
    config?: ModerationConfig.Raw | null;
  }
}
