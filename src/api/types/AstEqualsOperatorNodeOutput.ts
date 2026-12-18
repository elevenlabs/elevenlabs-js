import * as core from '../../core';
import {
  AstEqualsOperatorNodeOutputType,
  astEqualsOperatorNodeOutputType,
} from './AstEqualsOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstEqualsOperatorNodeOutput {
  type: 'eq_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astEqualsOperatorNodeOutput = core.serialization.object({});
export const astEqualsOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astEqualsOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstEqualsOperatorNodeOutput>;
export const astEqualsOperatorNodeOutputResponse = astEqualsOperatorNodeOutput;
export const astEqualsOperatorNodeOutputRequest = astEqualsOperatorNodeOutput;
