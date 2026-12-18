import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  evaluationSettingsInputRequest,
  evaluationSettingsInputResponse,
} from '../../api/types/EvaluationSettingsInput';
import type { PromptEvaluationCriteria } from './PromptEvaluationCriteria';

export const EvaluationSettingsInput: core.serialization.Schema<
  EvaluationSettingsInput.Raw,
  ElevenLabs.EvaluationSettingsInput
> = evaluationSettingsInputResponse;

export declare namespace EvaluationSettingsInput {
  export interface Raw {
    criteria?: PromptEvaluationCriteria.Raw[] | null;
  }
}
