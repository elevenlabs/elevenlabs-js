import * as core from '../../core';
import {
  AstNotEqualsOperatorNodeOutputType,
  astNotEqualsOperatorNodeOutputType,
} from './AstNotEqualsOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstNotEqualsOperatorNodeOutput {
  type: 'neq_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astNotEqualsOperatorNodeOutput = core.serialization.object({});
export const astNotEqualsOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astNotEqualsOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstNotEqualsOperatorNodeOutput>;
export const astNotEqualsOperatorNodeOutputResponse = astNotEqualsOperatorNodeOutput;
export const astNotEqualsOperatorNodeOutputRequest = astNotEqualsOperatorNodeOutput;
