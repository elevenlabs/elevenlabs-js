import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestToolCallParameterEvalRequest,
  unitTestToolCallParameterEvalResponse,
} from '../../api/types/UnitTestToolCallParameterEval';
import type { ExactParameterEvaluationStrategy as _ExactParameterEvaluationStrategy } from './ExactParameterEvaluationStrategy';
import type { LlmParameterEvaluationStrategy as _LlmParameterEvaluationStrategy } from './LlmParameterEvaluationStrategy';
import type { MatchAnythingParameterEvaluationStrategy as _MatchAnythingParameterEvaluationStrategy } from './MatchAnythingParameterEvaluationStrategy';
import type { RegexParameterEvaluationStrategy as _RegexParameterEvaluationStrategy } from './RegexParameterEvaluationStrategy';

export const UnitTestToolCallParameterEval: core.serialization.Schema<
  UnitTestToolCallParameterEval.Raw,
  ElevenLabs.UnitTestToolCallParameterEval
> = unitTestToolCallParameterEvalResponse;

export declare namespace UnitTestToolCallParameterEval {
  export type Raw =
    | UnitTestToolCallParameterEval.Llm
    | UnitTestToolCallParameterEval.Regex
    | UnitTestToolCallParameterEval.Exact
    | UnitTestToolCallParameterEval.Anything;

  export interface Llm extends _LlmParameterEvaluationStrategy.Raw {
    type: 'llm';
  }
  export interface Regex extends _RegexParameterEvaluationStrategy.Raw {
    type: 'regex';
  }
  export interface Exact extends _ExactParameterEvaluationStrategy.Raw {
    type: 'exact';
  }
  export interface Anything extends _MatchAnythingParameterEvaluationStrategy.Raw {
    type: 'anything';
  }
}
