import * as core from '../../core';
import {
  AstAndOperatorNodeOutputType,
  astAndOperatorNodeOutputType,
} from './AstAndOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstAndOperatorNodeOutput {
  type: 'and_operator';
  /** Child nodes of the logical operator. */
  children: AstNodeOutput[];
}
const _astAndOperatorNodeOutput = core.serialization.object({});
export const astAndOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astAndOperatorNodeOutput.extend(
    core.serialization.object({
      children: core.serialization.list(core.serialization.lazy(() => astNodeOutput)),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstAndOperatorNodeOutput>;
export const astAndOperatorNodeOutputResponse = astAndOperatorNodeOutput;
export const astAndOperatorNodeOutputRequest = astAndOperatorNodeOutput;
