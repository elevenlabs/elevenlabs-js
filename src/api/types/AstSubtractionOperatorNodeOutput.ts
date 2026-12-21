import * as core from '../../core';
import {
  AstSubtractionOperatorNodeOutputType,
  astSubtractionOperatorNodeOutputType,
} from './AstSubtractionOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstSubtractionOperatorNodeOutput {
  type: 'sub_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astSubtractionOperatorNodeOutput = core.serialization.object({});
export const astSubtractionOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astSubtractionOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstSubtractionOperatorNodeOutput>;
export const astSubtractionOperatorNodeOutputResponse = astSubtractionOperatorNodeOutput;
export const astSubtractionOperatorNodeOutputRequest = astSubtractionOperatorNodeOutput;
