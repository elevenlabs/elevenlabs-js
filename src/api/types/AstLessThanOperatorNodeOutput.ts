import * as core from '../../core';
import {
  AstLessThanOperatorNodeOutputType,
  astLessThanOperatorNodeOutputType,
} from './AstLessThanOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstLessThanOperatorNodeOutput {
  type: 'lt_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astLessThanOperatorNodeOutput = core.serialization.object({});
export const astLessThanOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astLessThanOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstLessThanOperatorNodeOutput>;
export const astLessThanOperatorNodeOutputResponse = astLessThanOperatorNodeOutput;
export const astLessThanOperatorNodeOutputRequest = astLessThanOperatorNodeOutput;
