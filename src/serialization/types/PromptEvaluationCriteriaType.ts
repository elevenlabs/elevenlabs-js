import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promptEvaluationCriteriaType } from '../../api/types/PromptEvaluationCriteriaType';

export const PromptEvaluationCriteriaType: core.serialization.Schema<
  PromptEvaluationCriteriaType.Raw,
  ElevenLabs.PromptEvaluationCriteriaType
> = promptEvaluationCriteriaType;

export declare namespace PromptEvaluationCriteriaType {
  export type Raw = 'prompt';
}
