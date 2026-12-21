import * as core from '../../core';
import {
  AstMultiplicationOperatorNodeOutputType,
  astMultiplicationOperatorNodeOutputType,
} from './AstMultiplicationOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstMultiplicationOperatorNodeOutput {
  type: 'mul_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astMultiplicationOperatorNodeOutput = core.serialization.object({});
export const astMultiplicationOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astMultiplicationOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstMultiplicationOperatorNodeOutput>;
export const astMultiplicationOperatorNodeOutputResponse = astMultiplicationOperatorNodeOutput;
export const astMultiplicationOperatorNodeOutputRequest = astMultiplicationOperatorNodeOutput;
