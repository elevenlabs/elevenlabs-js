import * as core from '../../core';
import {
  AstGreaterThanOrEqualsOperatorNodeOutputType,
  astGreaterThanOrEqualsOperatorNodeOutputType,
} from './AstGreaterThanOrEqualsOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstGreaterThanOrEqualsOperatorNodeOutput {
  type: 'gte_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astGreaterThanOrEqualsOperatorNodeOutput = core.serialization.object({});
export const astGreaterThanOrEqualsOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astGreaterThanOrEqualsOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstGreaterThanOrEqualsOperatorNodeOutput>;
export const astGreaterThanOrEqualsOperatorNodeOutputResponse =
  astGreaterThanOrEqualsOperatorNodeOutput;
export const astGreaterThanOrEqualsOperatorNodeOutputRequest =
  astGreaterThanOrEqualsOperatorNodeOutput;
