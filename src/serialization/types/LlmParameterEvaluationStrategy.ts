import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmParameterEvaluationStrategyRequest,
  llmParameterEvaluationStrategyResponse,
} from '../../api/types/LlmParameterEvaluationStrategy';
import type { LlmParameterEvaluationStrategyType } from './LlmParameterEvaluationStrategyType';

export const LlmParameterEvaluationStrategy: core.serialization.Schema<
  LlmParameterEvaluationStrategy.Raw,
  ElevenLabs.LlmParameterEvaluationStrategy
> = llmParameterEvaluationStrategyResponse as unknown as core.serialization.Schema<
  LlmParameterEvaluationStrategy.Raw,
  ElevenLabs.LlmParameterEvaluationStrategy
>;

export declare namespace LlmParameterEvaluationStrategy {
  export interface Raw {
    type: LlmParameterEvaluationStrategyType.Raw;
    description: string;
  }
}
