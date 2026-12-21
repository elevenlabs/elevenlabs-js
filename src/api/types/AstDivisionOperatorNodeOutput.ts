import * as core from '../../core';
import {
  AstDivisionOperatorNodeOutputType,
  astDivisionOperatorNodeOutputType,
} from './AstDivisionOperatorNodeOutputType';
import { AstNodeOutput, astNodeOutput } from './AstNodeOutput';

export interface AstDivisionOperatorNodeOutput {
  type: 'div_operator';
  left: AstNodeOutput;
  right: AstNodeOutput;
}
const _astDivisionOperatorNodeOutput = core.serialization.object({});
export const astDivisionOperatorNodeOutput = core.serialization.lazyObject(() =>
  _astDivisionOperatorNodeOutput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeOutput),
      right: core.serialization.lazy(() => astNodeOutput),
    }),
  ),
) as unknown as core.serialization.Schema<any, AstDivisionOperatorNodeOutput>;
export const astDivisionOperatorNodeOutputResponse = astDivisionOperatorNodeOutput;
export const astDivisionOperatorNodeOutputRequest = astDivisionOperatorNodeOutput;
