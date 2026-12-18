import * as core from '../../core';
import {
  AstOrOperatorNodeOutputType,
  astOrOperatorNodeOutputType,
} from './AstOrOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstOrOperatorNodeOutput {
  type: 'or_operator';
  /** Child nodes of the logical operator. */
  children: AstNodeOutput[];
}
const _astOrOperatorNodeOutput = core.serialization.object({});
export const astOrOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astOrOperatorNodeOutput.extend(
    core.serialization.object({
      children: core.serialization.list(core.serialization.lazy(() => astNodeOutput)),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstOrOperatorNodeOutput>;
export const astOrOperatorNodeOutputResponse = astOrOperatorNodeOutput;
export const astOrOperatorNodeOutputRequest = astOrOperatorNodeOutput;
