import * as core from '../../core';
import {
  AstConditionalOperatorNodeOutputType,
  astConditionalOperatorNodeOutputType,
} from './AstConditionalOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstConditionalOperatorNodeOutput {
  type: 'conditional_operator';
  condition: AstNodeOutput;
  trueExpression: AstNodeOutput;
  falseExpression: AstNodeOutput;
}
const _astConditionalOperatorNodeOutput = core.serialization.object({});
export const astConditionalOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astConditionalOperatorNodeOutput.extend(
    core.serialization.object({
      condition: core.serialization.lazy(() => astNodeOutput),
      trueExpression: core.serialization.lazy(() => astNodeOutput),
      falseExpression: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstConditionalOperatorNodeOutput>;
export const astConditionalOperatorNodeOutputResponse = astConditionalOperatorNodeOutput;
export const astConditionalOperatorNodeOutputRequest = astConditionalOperatorNodeOutput;
