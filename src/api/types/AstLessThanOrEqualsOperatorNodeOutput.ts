import * as core from '../../core';
import {
  AstLessThanOrEqualsOperatorNodeOutputType,
  astLessThanOrEqualsOperatorNodeOutputType,
} from './AstLessThanOrEqualsOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstLessThanOrEqualsOperatorNodeOutput {
  type: 'lte_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astLessThanOrEqualsOperatorNodeOutput = core.serialization.object({});
export const astLessThanOrEqualsOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astLessThanOrEqualsOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstLessThanOrEqualsOperatorNodeOutput>;
export const astLessThanOrEqualsOperatorNodeOutputResponse = astLessThanOrEqualsOperatorNodeOutput;
export const astLessThanOrEqualsOperatorNodeOutputRequest = astLessThanOrEqualsOperatorNodeOutput;
