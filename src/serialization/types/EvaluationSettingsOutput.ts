import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  evaluationSettingsOutputRequest,
  evaluationSettingsOutputResponse,
} from '../../api/types/EvaluationSettingsOutput';
import type { PromptEvaluationCriteria } from './PromptEvaluationCriteria';

export const EvaluationSettingsOutput: core.serialization.Schema<
  EvaluationSettingsOutput.Raw,
  ElevenLabs.EvaluationSettingsOutput
> = evaluationSettingsOutputResponse;

export declare namespace EvaluationSettingsOutput {
  export interface Raw {
    criteria?: PromptEvaluationCriteria.Raw[] | null;
  }
}
