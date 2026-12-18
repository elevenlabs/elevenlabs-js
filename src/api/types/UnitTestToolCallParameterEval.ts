import * as core from '../../core';
import {
  LlmParameterEvaluationStrategy as _LlmParameterEvaluationStrategy,
  llmParameterEvaluationStrategy,
} from './LlmParameterEvaluationStrategy';
import {
  RegexParameterEvaluationStrategy as _RegexParameterEvaluationStrategy,
  regexParameterEvaluationStrategy,
} from './RegexParameterEvaluationStrategy';
import {
  ExactParameterEvaluationStrategy as _ExactParameterEvaluationStrategy,
  exactParameterEvaluationStrategy,
} from './ExactParameterEvaluationStrategy';
import {
  MatchAnythingParameterEvaluationStrategy as _MatchAnythingParameterEvaluationStrategy,
  matchAnythingParameterEvaluationStrategy,
} from './MatchAnythingParameterEvaluationStrategy';

export type UnitTestToolCallParameterEval =
  | UnitTestToolCallParameterEval.Llm
  | UnitTestToolCallParameterEval.Regex
  | UnitTestToolCallParameterEval.Exact
  | UnitTestToolCallParameterEval.Anything;

export namespace UnitTestToolCallParameterEval {
  export interface Llm extends _LlmParameterEvaluationStrategy {
    type: 'llm';
  }
  export interface Regex extends _RegexParameterEvaluationStrategy {
    type: 'regex';
  }
  export interface Exact extends _ExactParameterEvaluationStrategy {
    type: 'exact';
  }
  export interface Anything extends _MatchAnythingParameterEvaluationStrategy {
    type: 'anything';
  }
}

export const unitTestToolCallParameterEval: core.serialization.Schema<
  any,
  UnitTestToolCallParameterEval
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  llm: core.serialization.lazyObject(
    () => llmParameterEvaluationStrategy as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  regex: core.serialization.lazyObject(
    () => regexParameterEvaluationStrategy as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exact: core.serialization.lazyObject(
    () => exactParameterEvaluationStrategy as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  anything: core.serialization.lazyObject(
    () =>
      matchAnythingParameterEvaluationStrategy as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const unitTestToolCallParameterEvalResponse = unitTestToolCallParameterEval;
export const unitTestToolCallParameterEvalRequest = unitTestToolCallParameterEval;
