import * as core from '../../core';
import {
  AstAdditionOperatorNodeOutputType,
  astAdditionOperatorNodeOutputType,
} from './AstAdditionOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstAdditionOperatorNodeOutput {
  type: 'add_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astAdditionOperatorNodeOutput = core.serialization.object({});
export const astAdditionOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astAdditionOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstAdditionOperatorNodeOutput>;
export const astAdditionOperatorNodeOutputResponse = astAdditionOperatorNodeOutput;
export const astAdditionOperatorNodeOutputRequest = astAdditionOperatorNodeOutput;
