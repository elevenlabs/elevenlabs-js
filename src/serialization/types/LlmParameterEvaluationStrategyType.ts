import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmParameterEvaluationStrategyType } from '../../api/types/LlmParameterEvaluationStrategyType';

export const LlmParameterEvaluationStrategyType: core.serialization.Schema<
  LlmParameterEvaluationStrategyType.Raw,
  ElevenLabs.LlmParameterEvaluationStrategyType
> = llmParameterEvaluationStrategyType;

export declare namespace LlmParameterEvaluationStrategyType {
  export type Raw = 'llm';
}
