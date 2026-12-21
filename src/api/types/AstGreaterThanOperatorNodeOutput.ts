import * as core from '../../core';
import {
  AstGreaterThanOperatorNodeOutputType,
  astGreaterThanOperatorNodeOutputType,
} from './AstGreaterThanOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstGreaterThanOperatorNodeOutput {
  type: 'gt_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astGreaterThanOperatorNodeOutput = core.serialization.object({});
export const astGreaterThanOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astGreaterThanOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstGreaterThanOperatorNodeOutput>;
export const astGreaterThanOperatorNodeOutputResponse = astGreaterThanOperatorNodeOutput;
export const astGreaterThanOperatorNodeOutputRequest = astGreaterThanOperatorNodeOutput;
